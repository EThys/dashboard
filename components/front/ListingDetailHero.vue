<script setup lang="ts">
import { ArrowLeft, Heart, MapPin, Share2 } from 'lucide-vue-next'
import { Button } from '@/components/ui'
import ListingPhotoMosaic from '@/components/front/ListingPhotoMosaic.vue'

withDefaults(
  defineProps<{
    title: string
    images?: string[]
    location?: string
    /** Pastille principale (ex. Hôtel, Service, Terrain) */
    badge?: string
    /** Ligne de prix / résumé à côté du lieu */
    priceHint?: string
    showActions?: boolean
    isFavorite?: boolean
    showBack?: boolean
  }>(),
  {
    images: () => [],
    location: '',
    badge: '',
    priceHint: '',
    showActions: true,
    isFavorite: false,
    showBack: true,
  },
)

const emit = defineEmits<{
  back: []
  favorite: []
  share: []
  open: [index: number]
}>()
</script>

<template>
  <div class="border-b border-border/40 bg-background">
    <!-- Mobile : mosaïque full-bleed d’abord -->
    <div class="md:hidden">
      <ListingPhotoMosaic
        :images="images || []"
        :alt="title"
        @open="(i) => emit('open', i)"
      />
      <div class="container mx-auto px-4 pt-4 pb-6 sm:px-6">
        <button
          v-if="showBack"
          type="button"
          class="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
          @click="emit('back')"
        >
          <ArrowLeft class="h-4 w-4" />
          Retour
        </button>
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0 space-y-2">
            <h1 class="text-2xl font-black tracking-tight text-foreground leading-tight">
              {{ title }}
            </h1>
            <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span v-if="location" class="inline-flex items-center gap-1.5">
                <MapPin class="h-3.5 w-3.5 shrink-0 text-primary" />
                {{ location }}
              </span>
              <template v-if="badge">
                <span v-if="location" class="text-border">·</span>
                <span>{{ badge }}</span>
              </template>
              <template v-if="priceHint">
                <span v-if="location || badge" class="text-border">·</span>
                <span class="font-semibold text-foreground">{{ priceHint }}</span>
              </template>
              <slot name="meta" />
            </p>
            <slot name="below-title" />
          </div>
          <div v-if="showActions" class="flex shrink-0 gap-2">
            <slot name="actions">
              <Button type="button" size="icon" variant="outline" class="h-10 w-10 rounded-full" @click="emit('favorite')">
                <Heart class="h-4 w-4" :class="{ 'fill-red-500 text-red-500': isFavorite }" />
              </Button>
              <Button type="button" size="icon" variant="outline" class="h-10 w-10 rounded-full" @click="emit('share')">
                <Share2 class="h-4 w-4" />
              </Button>
            </slot>
          </div>
        </div>
      </div>
    </div>

    <!-- Desktop / tablette large -->
    <div class="container mx-auto hidden px-4 pt-6 sm:px-6 lg:px-8 md:block">
      <div class="mb-5 flex flex-wrap items-start justify-between gap-4">
        <div class="min-w-0 space-y-2">
          <button
            v-if="showBack"
            type="button"
            class="mb-1 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
            @click="emit('back')"
          >
            <ArrowLeft class="h-4 w-4" />
            Retour
          </button>
          <h1 class="text-2xl font-black tracking-tight text-foreground sm:text-3xl md:text-4xl">
            {{ title }}
          </h1>
          <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
            <span v-if="location" class="inline-flex items-center gap-1.5">
              <MapPin class="h-3.5 w-3.5 shrink-0 text-primary" />
              {{ location }}
            </span>
            <template v-if="badge">
              <span v-if="location" class="text-border">·</span>
              <span>{{ badge }}</span>
            </template>
            <template v-if="priceHint">
              <span v-if="location || badge" class="text-border">·</span>
              <span class="font-semibold text-foreground">{{ priceHint }}</span>
            </template>
            <slot name="meta" />
          </p>
          <slot name="below-title" />
        </div>
        <div v-if="showActions" class="flex shrink-0 gap-2">
          <slot name="actions">
            <Button type="button" size="icon" variant="outline" class="h-10 w-10 rounded-full" @click="emit('favorite')">
              <Heart class="h-4 w-4" :class="{ 'fill-red-500 text-red-500': isFavorite }" />
            </Button>
            <Button type="button" size="icon" variant="outline" class="h-10 w-10 rounded-full" @click="emit('share')">
              <Share2 class="h-4 w-4" />
            </Button>
          </slot>
        </div>
      </div>
      <ListingPhotoMosaic
        class="mb-8"
        :images="images || []"
        :alt="title"
        @open="(i) => emit('open', i)"
      />
    </div>
  </div>
</template>
