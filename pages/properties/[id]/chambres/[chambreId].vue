<script setup lang="ts">
import ListingDetailHero from '@/components/front/ListingDetailHero.vue'
import StayBookingWizard from '@/components/front/StayBookingWizard.vue'
import { decodeId } from '@/utils/urlObfuscator'
import { propertyPublicPath } from '@/utils/propertyLink'
import { normalizeHotel } from '@/utils/propertyNormalizer'
import { formatCurrency } from '@/utils/currency'
import { resolveHotelRoomPrice } from '@/utils/hotelStartingPrice'
import { openPhotoLightbox } from '@/composables/usePhotoLightbox'
import { useAuthStore } from '@/stores/auth'
import { usePropertyStore } from '@/stores/properties'
import { useReservationStore } from '@/stores/reservations'
import { toast } from 'vue-sonner'

definePageMeta({ layout: 'default' })

const route = useRoute()
const config = useRuntimeConfig()
const authStore = useAuthStore()
const propertyStore = usePropertyStore()
const resStore = useReservationStore()

const hotelId = computed(() => decodeId(String(route.params.id)))
const roomId = computed(() => decodeId(String(route.params.chambreId)))

const { data, pending } = useAsyncData(
  () => `hotel-room-${hotelId.value}-${roomId.value}`,
  async () => {
    const apiBase = config.public.apiBase as string
    const cached = propertyStore.hotels.find((item) => Number(item.hotel?.id) === hotelId.value)
    if (!cached) {
      await propertyStore.fetchHotels(apiBase, { includeRooms: false })
    }
    const row = propertyStore.hotels.find((item) => Number(item.hotel?.id) === hotelId.value)
    if (!row?.hotel) return null
    const hotel = normalizeHotel(row)
    const room = hotel.hotelChambres?.find((chambre) => chambre.id === roomId.value) ?? null
    return { hotel, room }
  },
  { server: false, lazy: true, watch: [hotelId, roomId] }
)

const hotel = computed(() => data.value?.hotel ?? null)
const room = computed(() => data.value?.room ?? null)
const images = computed(() => room.value?.images?.length ? room.value.images : room.value?.image ? [room.value.image] : [])
const nightPrice = computed(() => (room.value ? resolveHotelRoomPrice(room.value) : 0))
const currencyCode = computed(() => room.value?.currencyLabel || 'USD')

function openLightbox(index = 0) {
  openPhotoLightbox(images.value, index)
}

const hotelPath = computed(() => propertyPublicPath(hotelId.value, 'hotel'))
const place = computed(() => hotel.value?.fullAddress || hotel.value?.location || '')

const isSending = ref(false)

useSeoMeta({
  title: () => room.value ? `${room.value.title} — ${hotel.value?.title || 'Hôtel'}` : 'Chambre',
})

function shortTime(value: string) {
  const [h = '00', m = '00'] = String(value || '').split(':')
  return `${h.padStart(2, '0')}:${m.padStart(2, '0')}`
}

async function onReserve(payload: {
  startDate: string
  endDate: string
  arrivalTime: string
  departureTime: string
  message: string
}) {
  const current = room.value
  if (!current || current.available === false || hotel.value?.sold) return
  if (!authStore.isAuthenticated || !authStore.user) {
    toast.error('Veuillez vous connecter pour réserver.')
    return navigateTo(`/login?reason=reservation&redirect=${route.fullPath}`)
  }
  if (!authStore.user.certified) {
    toast.error('Certification requise', {
      description: 'Vous devez certifier votre compte pour effectuer une réservation.',
    })
    return navigateTo('/compte/certification-requise')
  }
  isSending.value = true
  try {
    const scheduleNote = `Arrivée prévue ${shortTime(payload.arrivalTime)} · Départ prévu ${shortTime(payload.departureTime)}`
    const message = [payload.message.trim(), scheduleNote].filter(Boolean).join('\n\n')
    const res = await resStore.createReservation('chambre', current.id, {
      startDate: payload.startDate,
      endDate: payload.endDate,
      message,
      type: 'STANDARD',
      reservationHeure: payload.arrivalTime,
    })
    if (res.success) {
      toast.success('Demande de réservation envoyée !', {
        description: 'L’hôte vérifiera la disponibilité avant de confirmer le séjour.',
      })
    } else {
      toast.error(res.message || 'Impossible d’envoyer la réservation.')
    }
  } catch {
    toast.error('Une erreur technique est survenue.')
  } finally {
    isSending.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <div v-if="pending" class="mx-auto max-w-5xl px-4 py-16">
      <div class="aspect-[2/1] animate-pulse rounded-2xl bg-muted" />
    </div>

    <div v-else-if="!hotel || !room" class="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 class="text-2xl font-black">Chambre introuvable</h1>
      <p class="mt-2 text-muted-foreground">Cette chambre n’est plus publiée.</p>
      <NuxtLink :to="hotelPath" class="mt-6 inline-block text-sm font-bold text-primary">Retour à l’hôtel</NuxtLink>
    </div>

    <div v-else class="pb-16">
      <ListingDetailHero
        :title="room.title"
        :images="images"
        :location="place"
        badge="Chambre"
        :price-hint="nightPrice > 0 ? `${formatCurrency(nightPrice, currencyCode)} / nuit` : ''"
        :show-actions="false"
        @back="navigateTo(hotelPath)"
        @open="openLightbox"
      >
        <template #below-title>
          <NuxtLink :to="hotelPath" class="text-sm font-semibold text-primary hover:underline">
            {{ hotel.title }}
          </NuxtLink>
        </template>
      </ListingDetailHero>

      <div class="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
        <div class="space-y-4">
          <div class="flex flex-wrap gap-2">
            <span
              class="rounded-full px-3 py-1 text-xs font-bold"
              :class="room.available === false ? 'bg-amber-500/15 text-amber-900' : 'bg-emerald-500/15 text-emerald-800'"
            >
              {{ room.available === false ? 'Indisponible' : 'Disponible' }}
            </span>
            <span v-if="room.numberPiece != null" class="rounded-full bg-muted px-3 py-1 text-xs font-medium">
              {{ room.numberPiece }} pièce(s)
            </span>
          </div>

          <div class="rounded-3xl border border-border/50 bg-card p-6 sm:p-8">
            <h2 class="text-lg font-bold">Description</h2>
            <p class="mt-3 whitespace-pre-line text-muted-foreground">{{ room.description || 'Aucune description.' }}</p>
          </div>
        </div>

        <StayBookingWizard
          :night-price="nightPrice"
          :currency-code="currencyCode"
          :price-hint="room.priceHeure || ''"
          :submitting="isSending"
          :disabled="room.available === false || hotel.sold"
          @submit="onReserve"
        />
      </div>
    </div>
  </div>
</template>
