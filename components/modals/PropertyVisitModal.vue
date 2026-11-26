<script setup lang="ts">
import { X, Loader2, CheckCircle, CalendarDays, Clock3 } from 'lucide-vue-next'
import { Button, Label } from '@/components/ui'
import CompactTimeSelect from '@/components/front/CompactTimeSelect.vue'
import StayDayPicker from '@/components/front/StayDayPicker.vue'
import { useAuthStore } from '@/stores/auth'
import { useReservationStore } from '@/stores/reservations'
import { evaluateReservationEligibility } from '@/composables/useReservationEligibility'
import { toast } from 'vue-sonner'
import { h } from 'vue'

const props = defineProps<{
  isOpen: boolean
  propertyId: number
  propertyTitle: string
  propertyType?: string
  chambreId?: number | null
}>()

const emit = defineEmits(['close', 'success'])

const resStore = useReservationStore()
const authStore = useAuthStore()
const isLoading = ref(false)
const isHotelRoom = computed(() => props.chambreId != null)
const step = ref(1)

const form = reactive({
  date: '',
  time: '10:00:00',
  message: '',
})

watch(
  () => props.isOpen,
  (open) => {
    if (!open) return
    step.value = 1
    form.date = ''
    form.time = isHotelRoom.value ? '14:00:00' : '10:00:00'
    form.message = ''
  },
)

function formatDay(iso: string) {
  if (!iso) return '—'
  return new Date(`${iso}T12:00:00`).toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

function shortTime(value: string) {
  const [h = '00', m = '00'] = String(value || '').split(':')
  return `${h.padStart(2, '0')}:${m.padStart(2, '0')}`
}

async function handleSubmit() {
  if (!authStore.isAuthenticated || !authStore.user) return

  if (!authStore.user?.certified) {
    toast.error('Certification requise', {
      description: 'Vous devez certifier votre compte pour programmer des visites ou effectuer des réservations.',
    })
    return navigateTo('/compte/certification-requise')
  }

  const elig = evaluateReservationEligibility(authStore.user as Record<string, unknown>)
  if (!elig.ok) {
    toast.error('Réservation impossible', { description: elig.message })
    if (elig.code === 'NOT_PREMIUM') await navigateTo('/compte/abonnement')
    return
  }

  if (!form.date) {
    toast.error('Choisissez une date.')
    return
  }

  isLoading.value = true
  try {
    const targetId = props.chambreId != null ? props.chambreId : props.propertyId
    const pType = props.chambreId != null ? 'chambre' : props.propertyType || 'Standard'
    const result = await resStore.createReservation(pType, targetId, {
      startDate: form.date,
      endDate: form.date,
      message:
        form.message ||
        (props.chambreId != null
          ? 'Demande de réservation pour cette chambre.'
          : 'Je souhaite visiter ce bien.'),
      type: 'VIP',
      reservationHeure: form.time,
    })

    if (result.success) {
      emit('success')
      emit('close')
      toast.success('Demande envoyée !', {
        description: 'Votre demande de réservation/visite a été envoyée avec succès !',
        icon: h(CheckCircle, { class: 'size-5 text-green-500' }),
        duration: 5000,
      })
    } else {
      toast.error('Échec de la demande', { description: result.message || 'Une erreur est survenue.' })
      if (result.code === 'NOT_PREMIUM') await navigateTo('/compte/abonnement')
    }
  } catch (e) {
    console.error(e)
    toast.error('Erreur technique', { description: 'Une erreur est survenue lors de la programmation.' })
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4">
    <div class="absolute inset-0 bg-black/60 backdrop-blur-md" @click="$emit('close')" />

    <div class="relative max-h-[94vh] w-full overflow-y-auto rounded-t-[1.75rem] bg-background shadow-2xl sm:max-w-lg sm:rounded-[1.75rem]">
      <div class="sticky top-0 z-10 flex items-center justify-between border-b border-border/50 bg-background/95 px-5 py-4 backdrop-blur">
        <div>
          <h2 class="text-lg font-black">
            {{ chambreId != null ? 'Réserver cette chambre' : 'Programmer une visite' }}
          </h2>
          <p class="text-xs font-bold uppercase tracking-widest text-primary">{{ propertyTitle }}</p>
        </div>
        <button type="button" class="rounded-xl p-2 text-muted-foreground hover:bg-muted" @click="$emit('close')">
          <X class="h-5 w-5" />
        </button>
      </div>

      <form class="space-y-5 px-5 py-5" @submit.prevent="handleSubmit">
        <div class="flex gap-2">
          <button
            type="button"
            class="flex-1 rounded-2xl border px-3 py-2 text-left text-xs font-bold transition"
            :class="step === 1 ? 'border-primary/40 bg-primary/10' : 'border-border/60'"
            @click="step = 1"
          >
            1 · Date
          </button>
          <button
            type="button"
            class="flex-1 rounded-2xl border px-3 py-2 text-left text-xs font-bold transition"
            :class="step === 2 ? 'border-primary/40 bg-primary/10' : 'border-border/60'"
            :disabled="!form.date"
            @click="form.date && (step = 2)"
          >
            2 · Heure
          </button>
        </div>

        <div v-if="step === 1" class="space-y-3">
          <div class="flex items-center gap-2 text-sm font-bold">
            <CalendarDays class="h-4 w-4 text-primary" />
            Date souhaitée
          </div>
          <StayDayPicker v-model="form.date" />
          <Button type="button" class="h-12 w-full rounded-xl font-bold" :disabled="!form.date" @click="step = 2">
            Continuer
          </Button>
        </div>

        <div v-else class="space-y-4">
          <div class="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3 text-sm">
            <p class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Date</p>
            <p class="font-bold">{{ formatDay(form.date) }} · {{ shortTime(form.time) }}</p>
          </div>

          <div class="space-y-2">
            <div class="flex items-center gap-2 text-sm font-bold">
              <Clock3 class="h-4 w-4 text-primary" />
              {{ isHotelRoom ? 'Heure d’arrivée' : 'Heure de visite' }}
            </div>
            <CompactTimeSelect v-model="form.time" />
          </div>

          <div class="space-y-2">
            <Label class="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Message</Label>
            <textarea
              v-model="form.message"
              class="min-h-[88px] w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm"
              :placeholder="chambreId != null ? 'Précisez votre séjour…' : 'Je souhaite visiter ce bien…'"
            />
          </div>

          <div class="flex gap-3">
            <Button type="button" variant="ghost" class="h-12 flex-1 rounded-xl font-bold" @click="step = 1">
              Retour
            </Button>
            <Button type="submit" class="h-12 flex-[2] rounded-xl font-bold" :disabled="isLoading || !form.date">
              <Loader2 v-if="isLoading" class="mr-2 h-4 w-4 animate-spin" />
              {{ chambreId != null ? 'Envoyer la demande' : 'Valider la visite' }}
            </Button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>
