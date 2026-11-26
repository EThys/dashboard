<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Grid2x2, Maximize } from 'lucide-vue-next'

const props = withDefaults(
  defineProps<{
    images: string[]
    alt?: string
    /** Nombre de vignettes à droite (Airbnb = 4) */
    sideCount?: number
  }>(),
  {
    alt: 'Photo',
    sideCount: 4,
  },
)

const emit = defineEmits<{
  open: [index: number]
}>()

const urls = computed(() => (props.images || []).filter(Boolean))
const main = computed(() => urls.value[0] || '')
const side = computed(() => urls.value.slice(1, 1 + props.sideCount))
const hasMosaic = computed(() => urls.value.length > 1)

const mobileScroller = ref<HTMLElement | null>(null)
const mobileIndex = ref(0)

function open(index: number) {
  if (!urls.value.length) return
  emit('open', Math.max(0, Math.min(index, urls.value.length - 1)))
}

function syncMobileIndex() {
  const root = mobileScroller.value
  if (!root || !urls.value.length) return
  const width = root.clientWidth || 1
  mobileIndex.value = Math.min(
    urls.value.length - 1,
    Math.max(0, Math.round(root.scrollLeft / width)),
  )
}

let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  if (typeof ResizeObserver === 'undefined') return
  resizeObserver = new ResizeObserver(() => syncMobileIndex())
  if (mobileScroller.value) resizeObserver.observe(mobileScroller.value)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
})

watch(
  () => urls.value.join('|'),
  () => {
    mobileIndex.value = 0
    if (mobileScroller.value) mobileScroller.value.scrollLeft = 0
  },
)
</script>

<template>
  <div class="listing-photo-mosaic relative w-full overflow-hidden rounded-none bg-muted sm:rounded-xl md:rounded-2xl">
    <!-- Mobile : carrousel swipe -->
    <div class="md:hidden">
      <div
        v-if="urls.length"
        ref="mobileScroller"
        class="flex aspect-[4/3] w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        @scroll.passive="syncMobileIndex"
      >
        <button
          v-for="(url, index) in urls"
          :key="`${url}-${index}`"
          type="button"
          class="relative h-full w-full shrink-0 snap-center basis-full"
          :aria-label="`Voir la photo ${index + 1} sur ${urls.length}`"
          @click="open(index)"
        >
          <img
            :src="url"
            :alt="index === 0 ? alt : `${alt} ${index + 1}`"
            class="h-full w-full object-cover"
            :loading="index === 0 ? 'eager' : 'lazy'"
            decoding="async"
          />
        </button>
      </div>

      <div
        v-else
        class="flex aspect-[4/3] w-full items-center justify-center text-muted-foreground/50"
      >
        <Grid2x2 class="h-12 w-12" />
      </div>

      <div
        v-if="urls.length > 1"
        class="pointer-events-none absolute inset-x-0 bottom-14 flex justify-center gap-1.5"
      >
        <span
          v-for="(_, index) in urls.slice(0, 8)"
          :key="`m-dot-${index}`"
          class="h-1.5 rounded-full transition-all"
          :class="index === mobileIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/55'"
        />
      </div>

      <div
        v-if="urls.length > 1"
        class="absolute left-3 top-3 rounded-md bg-black/55 px-2 py-1 text-[11px] font-semibold tabular-nums text-white"
      >
        {{ mobileIndex + 1 }} / {{ urls.length }}
      </div>
    </div>

    <!-- Desktop : mosaïque -->
    <div
      v-if="main"
      class="relative hidden aspect-[2/1] w-full md:grid"
      :class="hasMosaic ? 'grid-cols-4 grid-rows-2 gap-2' : 'grid-cols-1'"
    >
      <button
        type="button"
        class="relative col-span-2 row-span-2 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        :class="!hasMosaic ? 'col-span-4 row-span-2' : ''"
        :aria-label="`Voir la photo 1 sur ${urls.length}`"
        @click="open(0)"
      >
        <img
          :src="main"
          :alt="alt"
          class="h-full w-full object-cover transition duration-300 hover:brightness-[0.92]"
          loading="eager"
          decoding="async"
        />
      </button>

      <button
        v-for="(url, i) in side"
        :key="`${url}-${i}`"
        type="button"
        class="relative min-h-0 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        :aria-label="`Voir la photo ${i + 2} sur ${urls.length}`"
        @click="open(i + 1)"
      >
        <img
          :src="url"
          :alt="`${alt} ${i + 2}`"
          class="h-full w-full object-cover transition duration-300 hover:brightness-[0.92]"
          loading="lazy"
          decoding="async"
        />
      </button>

      <div
        v-for="n in Math.max(0, sideCount - side.length)"
        :key="`empty-${n}`"
        class="bg-muted/80"
        aria-hidden="true"
      />
    </div>

    <div
      v-if="!main"
      class="hidden aspect-[2/1] w-full items-center justify-center text-muted-foreground/50 md:flex"
    >
      <Grid2x2 class="h-12 w-12" />
    </div>

    <button
      v-if="urls.length"
      type="button"
      class="absolute bottom-3 right-3 z-10 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-lg border border-foreground/15 bg-background/95 px-2.5 py-1.5 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm transition hover:bg-background sm:bottom-4 sm:right-4 sm:gap-2 sm:px-3 sm:py-2 sm:text-sm"
      @click="open(mobileIndex || 0)"
    >
      <Maximize class="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
      <span class="truncate sm:hidden">Photos</span>
      <span class="hidden truncate sm:inline">Afficher toutes les photos</span>
      <span v-if="urls.length > 1" class="tabular-nums text-muted-foreground">({{ urls.length }})</span>
    </button>
  </div>
</template>
