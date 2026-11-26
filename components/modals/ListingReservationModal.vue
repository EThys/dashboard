<script setup lang="ts">
import { X } from 'lucide-vue-next'
import StayBookingWizard from '@/components/front/StayBookingWizard.vue'
import StayDayPicker from '@/components/front/StayDayPicker.vue'
import { Button, Label } from '@/components/ui'
import { useAuthStore } from '@/stores/auth'
import { useReservationStore } from '@/stores/reservations'
import { toast } from 'vue-sonner'

const props = defineProps<{
  isOpen: boolean
  listingId: number
  listingTitle: string
  type: 'vacance' | 'chambre' | 'standard'
}>()

const emit = defineEmits(['close', 'success'])

const authStore = useAuthStore()
const resStore = useReservationStore()
const isHotelRoom = computed(() => props.type === 'chambre')
const isLoading = ref(false)

const simpleForm = reactive({
  startDate: '',
  endDate: '',
  message: '',
})

watch(
  () => props.isOpen,
  (open) => {
    if (!open) return
    simpleForm.startDate = ''
    simpleForm.endDate = ''
    simpleForm.message = ''
  },
)

function shortTime(value: string) {
  const [h = '00', m = '00'] = String(value || '').split(':')
  return `${h.padStart(2, '0')}:${m.padStart(2, '0')}`
}

async function ensureAuth() {
  if (!authStore.isAuthenticated || !authStore.user) {
    toast.error('Veuillez vous connecter pour réserver.')
    return false
  }
  if (!authStore.user?.certified) {
    toast.error('Certification requise', {
      description: 'Vous devez certifier votre compte pour effectuer une réservation.',
    })
    navigateTo('/compte/certification-requise')
    return false
  }
  return true
}

async function onHotelSubmit(payload: {
  startDate: string
  endDate: string
  arrivalTime: string
  departureTime: string
  message: string
}) {
  if (!(await ensureAuth())) return
  isLoading.value = true
  try {
    const scheduleNote = `Arrivée prévue ${shortTime(payload.arrivalTime)} · Départ prévu ${shortTime(payload.departureTime)}`
    const message = [payload.message.trim(), scheduleNote].filter(Boolean).join('\n\n')
    const res = await resStore.createReservation(props.type, props.listingId, {
      startDate: payload.startDate,
      endDate: payload.endDate,
      message,
      type: 'STANDARD',
      reservationHeure: payload.arrivalTime,
    })
    if (res.success) {
      toast.success('Demande de réservation envoyée !')
      emit('success')
      emit('close')
    } else {
      toast.error(res.message || 'Impossible d’envoyer la réservation.')
    }
  } catch {
    toast.error('Une erreur technique est survenue.')
  } finally {
    isLoading.value = false
  }
}

async function onSimpleSubmit() {
  if (!(await ensureAuth())) return
  if (!simpleForm.startDate || !simpleForm.endDate) {
    toast.error('Choisissez les dates du séjour.')
    return
  }
  isLoading.value = true
  try {
    const res = await resStore.createReservation(props.type, props.listingId, {
      startDate: simpleForm.startDate,
      endDate: simpleForm.endDate,
      message: simpleForm.message,
      type: 'STANDARD',
      reservationHeure: '09:00:00',
    })
    if (res.success) {
      toast.success('Demande de réservation envoyée !')
      emit('success')
      emit('close')
    } else {
      toast.error(res.message || 'Impossible d’envoyer la réservation.')
    }
  } catch {
    toast.error('Une erreur technique est survenue.')
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4">
    <div class="absolute inset-0 bg-black/60 backdrop-blur-md" @click="$emit('close')" />

    <div class="relative max-h-[94vh] w-full overflow-y-auto rounded-t-[1.75rem] bg-background shadow-2xl sm:max-w-3xl sm:rounded-[1.75rem]">
      <div class="sticky top-0 z-10 flex items-center justify-between border-b border-border/50 bg-background/95 px-5 py-4 backdrop-blur">
        <div>
          <h2 class="text-lg font-black text-foreground">Finaliser la réservation</h2>
          <p class="text-xs font-bold uppercase tracking-widest text-primary">{{ listingTitle }}</p>
        </div>
        <button type="button" class="rounded-xl p-2 text-muted-foreground hover:bg-muted" @click="$emit('close')">
          <X class="h-5 w-5" />
        </button>
      </div>

      <div class="p-4 sm:p-6">
        <StayBookingWizard
          v-if="isHotelRoom"
          :submitting="isLoading"
          @submit="onHotelSubmit"
        />

        <form v-else class="mx-auto max-w-xl space-y-5" @submit.prevent="onSimpleSubmit">
          <div class="space-y-2">
            <Label class="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Date de début</Label>
            <StayDayPicker v-model="simpleForm.startDate" />
          </div>
          <div class="space-y-2">
            <Label class="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Date de fin</Label>
            <StayDayPicker v-model="simpleForm.endDate" :after-date="simpleForm.startDate" />
          </div>
          <div class="space-y-2">
            <Label class="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Message</Label>
            <textarea
              v-model="simpleForm.message"
              class="min-h-[100px] w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm"
              placeholder="Précisez votre demande…"
            />
          </div>
          <div class="flex gap-3 pt-2">
            <Button type="button" variant="ghost" class="h-12 flex-1 rounded-xl font-bold" @click="$emit('close')">
              Annuler
            </Button>
            <Button
              type="submit"
              class="h-12 flex-[2] rounded-xl font-bold"
              :disabled="isLoading || !simpleForm.startDate || !simpleForm.endDate"
            >
              Confirmer
            </Button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
