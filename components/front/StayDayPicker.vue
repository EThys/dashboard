<script setup lang="ts">
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const props = defineProps<{
  modelValue: string
  minDate?: string
  /** Dates strictement après cette valeur (ex. départ > arrivée) */
  afterDate?: string
}>()

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const WEEKDAYS = ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di']

function localIso(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function parseIso(value: string | null | undefined): Date | null {
  if (!value) return null
  const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/)
  if (!match) return null
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1)
}

const effectiveMin = computed(() => {
  const today = localIso(new Date())
  const min = props.minDate || today
  if (props.afterDate) {
    const after = parseIso(props.afterDate)
    if (!after) return min
    after.setDate(after.getDate() + 1)
    const next = localIso(after)
    return next > min ? next : min
  }
  return min
})

const view = ref(startOfMonth(parseIso(props.modelValue) || parseIso(effectiveMin.value) || new Date()))

watch(
  () => props.modelValue,
  (value) => {
    const d = parseIso(value)
    if (d) view.value = startOfMonth(d)
  },
)

const monthLabel = computed(() =>
  view.value.toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' }),
)

const cells = computed(() => {
  const first = startOfMonth(view.value)
  const startWeekday = (first.getDay() + 6) % 7
  const daysInMonth = new Date(view.value.getFullYear(), view.value.getMonth() + 1, 0).getDate()
  const out: Array<{ iso: string; day: number } | null> = []
  for (let i = 0; i < startWeekday; i++) out.push(null)
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(view.value.getFullYear(), view.value.getMonth(), day)
    out.push({ iso: localIso(date), day })
  }
  while (out.length % 7 !== 0) out.push(null)
  return out
})

function isDisabled(iso: string) {
  return iso < effectiveMin.value
}

function selectDay(iso: string) {
  if (isDisabled(iso)) return
  emit('update:modelValue', iso)
}
</script>

<template>
  <div class="mx-auto w-full max-w-[280px] overflow-hidden rounded-xl border border-border/60 bg-card">
    <div class="flex items-center justify-between px-2 pb-0.5 pt-2">
      <button
        type="button"
        class="rounded-full p-1.5 text-foreground transition hover:bg-muted"
        aria-label="Mois précédent"
        @click="view = new Date(view.getFullYear(), view.getMonth() - 1, 1)"
      >
        <ChevronLeft class="h-3.5 w-3.5" />
      </button>
      <p class="text-xs font-black capitalize tracking-tight">{{ monthLabel }}</p>
      <button
        type="button"
        class="rounded-full p-1.5 text-foreground transition hover:bg-muted"
        aria-label="Mois suivant"
        @click="view = new Date(view.getFullYear(), view.getMonth() + 1, 1)"
      >
        <ChevronRight class="h-3.5 w-3.5" />
      </button>
    </div>

    <div class="grid grid-cols-7 px-1.5 text-center">
      <span
        v-for="day in WEEKDAYS"
        :key="day"
        class="py-0.5 text-[9px] font-bold uppercase tracking-wider text-muted-foreground"
      >
        {{ day }}
      </span>
    </div>

    <div class="grid grid-cols-7 gap-0.5 px-1.5 pb-2">
      <template v-for="(cell, index) in cells" :key="index">
        <div v-if="!cell" class="h-8" />
        <button
          v-else
          type="button"
          class="h-8 rounded-lg text-xs font-semibold transition"
          :disabled="isDisabled(cell.iso)"
          :class="[
            isDisabled(cell.iso) && 'cursor-not-allowed text-muted-foreground/35',
            !isDisabled(cell.iso) && cell.iso !== modelValue && 'hover:bg-primary/10',
            cell.iso === modelValue && 'bg-primary text-primary-foreground shadow-sm shadow-primary/20',
          ]"
          @click="selectDay(cell.iso)"
        >
          {{ cell.day }}
        </button>
      </template>
    </div>
  </div>
</template>
