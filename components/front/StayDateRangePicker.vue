<script setup lang="ts">
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const props = defineProps<{
  startDate: string
  endDate: string
  /** YYYY-MM-DD — jours avant exclus */
  minDate?: string
}>()

const effectiveMin = computed(() => props.minDate || localIso(new Date()))

const emit = defineEmits<{
  'update:startDate': [value: string]
  'update:endDate': [value: string]
}>()

const WEEKDAYS = ['Lu', 'Ma', 'Me', 'Je', 'Ve', 'Sa', 'Di']

const view = ref(startOfMonth(parseIso(props.startDate) || new Date()))
const hoverIso = ref<string | null>(null)

watch(
  () => props.startDate,
  (value) => {
    const d = parseIso(value)
    if (d) view.value = startOfMonth(d)
  },
)

const monthLabel = computed(() =>
  view.value.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' }),
)

const cells = computed(() => buildMonthCells(view.value))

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

function addMonths(date: Date, delta: number) {
  return new Date(date.getFullYear(), date.getMonth() + delta, 1)
}

function buildMonthCells(month: Date) {
  const first = startOfMonth(month)
  const startWeekday = (first.getDay() + 6) % 7 // Monday-first
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const cells: Array<{ iso: string; day: number; inMonth: boolean } | null> = []
  for (let i = 0; i < startWeekday; i++) cells.push(null)
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(month.getFullYear(), month.getMonth(), day)
    cells.push({ iso: localIso(date), day, inMonth: true })
  }
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

function isDisabled(iso: string) {
  return iso < effectiveMin.value
}

function isStart(iso: string) {
  return !!props.startDate && iso === props.startDate
}

function isEnd(iso: string) {
  return !!props.endDate && iso === props.endDate
}

function inRange(iso: string) {
  const start = props.startDate
  const end = props.endDate || (start && hoverIso.value && hoverIso.value > start ? hoverIso.value : '')
  if (!start || !end) return false
  const a = start < end ? start : end
  const b = start < end ? end : start
  return iso > a && iso < b
}

function selectDay(iso: string) {
  if (isDisabled(iso)) return
  const hasStart = !!props.startDate
  const hasEnd = !!props.endDate
  if (!hasStart || (hasStart && hasEnd)) {
    emit('update:startDate', iso)
    emit('update:endDate', '')
    hoverIso.value = null
    return
  }
  if (iso < props.startDate) {
    emit('update:startDate', iso)
    emit('update:endDate', props.startDate)
    return
  }
  emit('update:endDate', iso)
}

function onHover(iso: string | null) {
  if (!props.startDate || props.endDate) {
    hoverIso.value = null
    return
  }
  hoverIso.value = iso
}

const summary = computed(() => {
  const start = parseIso(props.startDate)
  const end = parseIso(props.endDate)
  const fmt = (d: Date) =>
    d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })
  if (start && end) {
    const nights = Math.max(1, Math.round((end.getTime() - start.getTime()) / 86400000))
    return {
      arrival: fmt(start),
      departure: fmt(end),
      nights,
    }
  }
  if (start) {
    return { arrival: fmt(start), departure: 'Choisir le départ', nights: 0 }
  }
  return { arrival: 'Choisir l’arrivée', departure: '—', nights: 0 }
})
</script>

<template>
  <div class="stay-date-range overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
    <div class="grid grid-cols-2 gap-px border-b border-border/60 bg-border/40">
      <div class="bg-card px-3 py-3">
        <p class="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Arrivée</p>
        <p class="mt-0.5 text-sm font-bold text-foreground">{{ summary.arrival }}</p>
      </div>
      <div class="bg-card px-3 py-3">
        <p class="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Départ</p>
        <p class="mt-0.5 text-sm font-bold text-foreground">{{ summary.departure }}</p>
      </div>
    </div>

    <div class="flex items-center justify-between px-3 pb-1 pt-3">
      <button
        type="button"
        class="rounded-full p-2 text-foreground transition hover:bg-muted"
        aria-label="Mois précédent"
        @click="view = addMonths(view, -1)"
      >
        <ChevronLeft class="h-4 w-4" />
      </button>
      <p class="text-sm font-black capitalize tracking-tight">{{ monthLabel }}</p>
      <button
        type="button"
        class="rounded-full p-2 text-foreground transition hover:bg-muted"
        aria-label="Mois suivant"
        @click="view = addMonths(view, 1)"
      >
        <ChevronRight class="h-4 w-4" />
      </button>
    </div>

    <div class="grid grid-cols-7 gap-y-1 px-2 pb-1 text-center">
      <span
        v-for="day in WEEKDAYS"
        :key="day"
        class="py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
      >
        {{ day }}
      </span>
    </div>

    <div class="grid grid-cols-7 gap-y-1 px-2 pb-3">
      <template v-for="(cell, index) in cells" :key="index">
        <div v-if="!cell" class="aspect-square" />
        <button
          v-else
          type="button"
          class="relative aspect-square select-none rounded-full text-sm font-semibold transition"
          :disabled="isDisabled(cell.iso)"
          :class="[
            isDisabled(cell.iso) && 'cursor-not-allowed text-muted-foreground/35',
            !isDisabled(cell.iso) && !isStart(cell.iso) && !isEnd(cell.iso) && 'hover:bg-primary/10',
            inRange(cell.iso) && 'rounded-none bg-primary/10 text-foreground',
            (isStart(cell.iso) || isEnd(cell.iso)) && 'bg-primary text-primary-foreground hover:bg-primary',
            isStart(cell.iso) && endDate && 'rounded-r-none',
            isEnd(cell.iso) && startDate && 'rounded-l-none',
          ]"
          @click="selectDay(cell.iso)"
          @mouseenter="onHover(cell.iso)"
          @mouseleave="onHover(null)"
        >
          {{ cell.day }}
        </button>
      </template>
    </div>

    <p
      v-if="summary.nights > 0"
      class="border-t border-border/50 bg-muted/30 px-3 py-2 text-center text-xs font-semibold text-muted-foreground"
    >
      {{ summary.nights }} nuit{{ summary.nights > 1 ? 's' : '' }}
    </p>
  </div>
</template>
