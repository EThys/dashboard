<script setup lang="ts">
import { ArrowLeft, ArrowRight, CalendarDays, Check, Loader2, MessageSquare, Wallet, X } from 'lucide-vue-next'
import { Button, Input, Label } from '@/components/ui'
import StayDayPicker from '@/components/front/StayDayPicker.vue'
import { useAuthStore } from '@/stores/auth'
import { ApiEndpoints, joinApi } from '@/utils/apiEndpoints'
import { toast } from 'vue-sonner'

const props = defineProps<{
  isOpen: boolean
  serviceId: number
  serviceTitle: string
  minPrice?: number
  currencyCode?: string
  deviseId?: number
}>()

const emit = defineEmits(['close', 'success'])

const config = useRuntimeConfig()
const authStore = useAuthStore()
const isLoading = ref(false)
const step = ref(1)

const form = reactive({
  startDate: '',
  endDate: '',
  description: '',
  budget: props.minPrice || 0,
})

watch(
  () => props.isOpen,
  (open) => {
    if (!open) return
    step.value = 1
    form.startDate = ''
    form.endDate = ''
    form.description = ''
    form.budget = props.minPrice || 0
  },
)

watch(
  () => props.minPrice,
  (value) => {
    if (value != null && !form.budget) form.budget = value
  },
)

const steps = [
  { id: 1, label: 'Début', hint: 'Date souhaitée' },
  { id: 2, label: 'Fin', hint: 'Optionnel' },
  { id: 3, label: 'Détails', hint: 'Budget & message' },
]

function formatDay(iso: string) {
  if (!iso) return '—'
  return new Date(`${iso}T12:00:00`).toLocaleDateString('fr-FR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  })
}

const canNext = computed(() => {
  if (step.value === 1) return !!form.startDate
  if (step.value === 2) return true
  return Number(form.budget) > 0
})

function goNext() {
  if (!canNext.value) return
  if (step.value === 1 && !form.endDate) form.endDate = form.startDate
  if (step.value < 3) step.value += 1
}

function goBack() {
  if (step.value > 1) step.value -= 1
}

function skipEndDate() {
  form.endDate = form.startDate
  step.value = 3
}

async function handleSubmit() {
  if (!authStore.isAuthenticated || !authStore.user) {
    toast.error('Veuillez vous connecter pour faire une demande.')
    return
  }
  if (!authStore.user?.certified) {
    toast.error('Certification requise', {
      description: 'Vous devez certifier votre compte pour effectuer des réservations.',
    })
    return navigateTo('/compte/certification-requise')
  }
  if (!form.startDate) {
    toast.error('Choisissez une date de début.')
    return
  }

  isLoading.value = true
  try {
    const uid = authStore.user.userId ?? (authStore.user as { id?: number }).id
    await $fetch(joinApi(config.public.apiBase as string, ApiEndpoints.sollicitation), {
      method: 'POST',
      headers: authStore.token ? { Authorization: `Bearer ${authStore.token}` } : {},
      body: {
        userId: uid,
        prestationId: props.serviceId,
        deviseId: props.deviseId || 1,
        budget: Number(form.budget),
        description: form.description,
        startDate: form.startDate,
        endDate: form.endDate || form.startDate,
      },
    })
    emit('success')
    emit('close')
    toast.success('Demande envoyée avec succès !', {
      description: 'Le prestataire vous répondra dans votre espace client.',
    })
  } catch (e) {
    console.error(e)
    toast.error('Une erreur est survenue lors de l’envoi de votre demande.')
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4">
    <div class="absolute inset-0 bg-black/60 backdrop-blur-md" @click="$emit('close')" />

    <div class="relative max-h-[94vh] w-full overflow-y-auto rounded-t-[1.75rem] bg-background shadow-2xl sm:max-w-xl sm:rounded-[1.75rem]">
      <div class="sticky top-0 z-10 flex items-center justify-between border-b border-border/50 bg-background/95 px-5 py-4 backdrop-blur">
        <div>
          <h2 class="text-lg font-black text-foreground">Demander une intervention</h2>
          <p class="text-xs font-bold uppercase tracking-widest text-primary">{{ serviceTitle }}</p>
        </div>
        <button type="button" class="rounded-xl p-2 text-muted-foreground hover:bg-muted" @click="$emit('close')">
          <X class="h-5 w-5" />
        </button>
      </div>

      <div class="space-y-5 px-5 py-5 sm:px-6">
        <ol class="grid grid-cols-3 gap-2">
          <li
            v-for="item in steps"
            :key="item.id"
            class="rounded-2xl border px-3 py-2.5 transition"
            :class="
              step === item.id
                ? 'border-primary/40 bg-primary/10'
                : step > item.id
                  ? 'border-emerald-500/30 bg-emerald-500/10'
                  : 'border-border/60 bg-muted/20'
            "
          >
            <div class="flex items-center gap-2">
              <span
                class="grid size-6 place-items-center rounded-full text-[10px] font-black"
                :class="
                  step > item.id
                    ? 'bg-emerald-500 text-white'
                    : step === item.id
                      ? 'bg-primary text-white'
                      : 'bg-muted text-muted-foreground'
                "
              >
                <Check v-if="step > item.id" class="h-3.5 w-3.5" />
                <template v-else>{{ item.id }}</template>
              </span>
              <div class="min-w-0">
                <p class="truncate text-xs font-bold">{{ item.label }}</p>
                <p class="truncate text-[10px] text-muted-foreground">{{ item.hint }}</p>
              </div>
            </div>
          </li>
        </ol>

        <div v-if="step === 1" class="space-y-3">
          <div class="flex items-center gap-2 text-sm font-bold">
            <CalendarDays class="h-4 w-4 text-primary" />
            Date de début
          </div>
          <StayDayPicker v-model="form.startDate" />
        </div>

        <div v-else-if="step === 2" class="space-y-3">
          <div class="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3 text-sm">
            <p class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Début choisi</p>
            <p class="mt-0.5 font-bold">{{ formatDay(form.startDate) }}</p>
          </div>
          <div class="flex items-center gap-2 text-sm font-bold">
            <CalendarDays class="h-4 w-4 text-primary" />
            Date de fin
          </div>
          <StayDayPicker v-model="form.endDate" :min-date="form.startDate" />
          <button
            type="button"
            class="text-sm font-semibold text-primary hover:underline"
            @click="skipEndDate"
          >
            Même jour — passer
          </button>
        </div>

        <div v-else class="space-y-5">
          <div class="grid gap-3 sm:grid-cols-2">
            <div class="rounded-2xl border border-border/60 bg-muted/25 p-4">
              <p class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Début</p>
              <p class="mt-1 font-black">{{ formatDay(form.startDate) }}</p>
            </div>
            <div class="rounded-2xl border border-border/60 bg-muted/25 p-4">
              <p class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Fin</p>
              <p class="mt-1 font-black">{{ formatDay(form.endDate || form.startDate) }}</p>
            </div>
          </div>

          <div class="space-y-2">
            <Label class="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              <Wallet class="h-3.5 w-3.5" />
              Budget estimé ({{ currencyCode || 'USD' }})
            </Label>
            <Input v-model="form.budget" type="number" step="0.01" min="0" class="h-12 rounded-xl" required />
          </div>

          <div class="space-y-2">
            <Label class="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
              <MessageSquare class="h-3.5 w-3.5" />
              Description (optionnel)
            </Label>
            <textarea
              v-model="form.description"
              class="min-h-[96px] w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm"
              placeholder="Détails sur votre besoin..."
            />
          </div>
        </div>

        <div class="flex flex-col-reverse gap-3 border-t border-border/50 pt-4 sm:flex-row sm:justify-between">
          <Button v-if="step > 1" type="button" variant="ghost" class="h-12 rounded-xl font-bold" @click="goBack">
            <ArrowLeft class="mr-2 h-4 w-4" />
            Retour
          </Button>
          <div v-else />

          <Button
            v-if="step < 3"
            type="button"
            class="h-12 rounded-xl px-8 font-bold"
            :disabled="!canNext"
            @click="goNext"
          >
            Continuer
            <ArrowRight class="ml-2 h-4 w-4" />
          </Button>
          <Button
            v-else
            type="button"
            class="h-12 rounded-xl px-8 font-bold"
            :disabled="isLoading || !form.startDate || Number(form.budget) <= 0"
            @click="handleSubmit"
          >
            <Loader2 v-if="isLoading" class="mr-2 h-4 w-4 animate-spin" />
            Envoyer la demande
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>
