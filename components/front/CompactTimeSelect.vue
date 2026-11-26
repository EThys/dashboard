<script setup lang="ts">
/** Compact hour/minute selects + quick presets — replaces the analog clock UI. */

const props = defineProps<{ modelValue: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const PRESETS = [
  { label: '10:00', value: '10:00:00' },
  { label: '12:00', value: '12:00:00' },
  { label: '14:00', value: '14:00:00' },
  { label: '16:00', value: '16:00:00' },
  { label: '18:00', value: '18:00:00' },
  { label: '20:00', value: '20:00:00' },
]

const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'))
const minutes = ['00', '15', '30', '45']

const hour = computed({
  get() {
    const [h = '14'] = String(props.modelValue || '14:00:00').split(':')
    return h.padStart(2, '0')
  },
  set(value: string) {
    emit('update:modelValue', `${value}:${minute.value}:00`)
  },
})

const minute = computed({
  get() {
    const parts = String(props.modelValue || '14:00:00').split(':')
    const m = Number(parts[1] || 0)
    const snapped = Math.round(m / 15) * 15
    return String(snapped === 60 ? 45 : snapped).padStart(2, '0')
  },
  set(value: string) {
    emit('update:modelValue', `${hour.value}:${value}:00`)
  },
})

function pickPreset(value: string) {
  emit('update:modelValue', value)
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex flex-wrap gap-2">
      <button
        v-for="preset in PRESETS"
        :key="preset.value"
        type="button"
        class="rounded-full border px-3 py-1.5 text-xs font-bold transition"
        :class="
          modelValue === preset.value
            ? 'border-primary bg-primary text-primary-foreground'
            : 'border-border/70 bg-background text-foreground hover:border-primary/40 hover:bg-primary/5'
        "
        @click="pickPreset(preset.value)"
      >
        {{ preset.label }}
      </button>
    </div>

    <div class="grid grid-cols-2 gap-2">
      <label class="space-y-1">
        <span class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Heure</span>
        <select
          v-model="hour"
          class="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm font-semibold"
        >
          <option v-for="h in hours" :key="h" :value="h">{{ h }} h</option>
        </select>
      </label>
      <label class="space-y-1">
        <span class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Minutes</span>
        <select
          v-model="minute"
          class="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm font-semibold"
        >
          <option v-for="m in minutes" :key="m" :value="m">{{ m }}</option>
        </select>
      </label>
    </div>
  </div>
</template>
