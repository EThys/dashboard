<script setup lang="ts">
import Hero from '~/components/front/Hero.vue'
import CombinedCategories from '~/components/front/CombinedCategories.vue'
import FeaturedProperties from '~/components/front/FeaturedProperties.vue'
import AllServices from '~/components/front/AllServices.vue'
import PropertySection from '~/components/front/PropertySection.vue'
import PromoStrip from '~/components/front/PromoStrip.vue'
import AgenciesShowcase from '~/components/front/AgenciesShowcase.vue'
import HowItWorks from '~/components/front/HowItWorks.vue'
import AppDownload from '~/components/front/AppDownload.vue'
import SectionShimmer from '~/components/front/SectionShimmer.vue'
import { usePropertyStore } from '@/stores/properties'

definePageMeta({
  layout: 'default'
})

useSeoMeta({
  title: 'Accueil',
  ogTitle: 'CasaNayo — Immobilier & Services n°1 en RDC',
  description:
    'CasaNayo centralise l’ensemble du parcours immobilier : recherche de biens, vente, location et services à domicile (électricien, plombier...). Elle simplifie votre vie en offrant tout au même endroit. Gérez tout depuis votre téléphone, partout en RDC.',
  ogDescription:
    'CasaNayo redéfinit l’expérience immobilière en Afrique. Trouvez votre propriété idéale, vendez ou louez votre bien, et accédez à des services pros en un clic. Partout et à tout moment.',
  ogImage: 'https://casanayo.com/logoCasa.png',
  ogUrl: 'https://casanayo.com',
  ogType: 'website',
  twitterCard: 'summary',
  twitterTitle: 'CasaNayo — Immobilier & Services n°1 en RDC',
  twitterDescription: 'Louer, Acheter, Vendre & Services — CasaNayo simplifie votre vie. Téléchargez l’app maintenant.',
  twitterImage: 'https://casanayo.com/logoCasa.png',
})

useHead({
  link: [{ rel: 'canonical', href: 'https://casanayo.com' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'CasaNayo',
        url: 'https://casanayo.com',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://casanayo.com/properties?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      }),
    },
  ],
})

const config = useRuntimeConfig()
const propertyStore = usePropertyStore()
const apiBase = config.public.apiBase as string

const hasHomeListings = computed(() =>
  propertyStore.getTerrains.length > 0 ||
  propertyStore.getBureaux.length > 0 ||
  propertyStore.getHotels.length > 0 ||
  propertyStore.getFestives.length > 0 ||
  propertyStore.getFuneraires.length > 0
)

const { pending: isLoadingProp } = useAsyncData(
  'home-properties',
  async () => {
    await Promise.all([
      propertyStore.fetchHotels(apiBase, { includeRooms: true }),
      propertyStore.fetchFestives(apiBase),
      propertyStore.fetchTerrains(apiBase),
      propertyStore.fetchBureaux(apiBase),
      propertyStore.fetchFuneraires(apiBase),
    ])
    return { loaded: true as const }
  },
  { lazy: true, server: false }
)
</script>

<template>
  <div>
    <Hero />

    <div class="reveal"><CombinedCategories /></div>
    <PromoStrip />

    <div class="reveal"><FeaturedProperties /></div>
    <div class="reveal"><AllServices /></div>

    <div v-if="isLoadingProp && !hasHomeListings">
      <SectionShimmer v-for="i in 2" :key="i" />
    </div>

    <div v-if="propertyStore.getHotels.length" class="reveal">
      <PropertySection
        title="Hôtels"
        subtitle="Séjour Inoubliable"
        :items="propertyStore.getHotels"
        typeId="Hotel"
      />
    </div>

    <div v-if="propertyStore.getFestives.length" class="reveal">
      <PropertySection
        title="Salles de Fête"
        subtitle="Célébrez en grand"
        :items="propertyStore.getFestives"
        typeId="Salle de fête"
      />
    </div>

    <div v-if="propertyStore.getTerrains.length" class="reveal">
      <PropertySection
        title="Terrains"
        subtitle="Construisez votre rêve"
        :items="propertyStore.getTerrains"
        typeId="Terrain"
      />
    </div>

    <div v-if="propertyStore.getBureaux.length" class="reveal">
      <PropertySection
        title="Bureaux"
        subtitle="Espace de travail"
        :items="propertyStore.getBureaux"
        typeId="Bureau"
      />
    </div>

    <div class="reveal">
      <AgenciesShowcase />
    </div>

    <div v-if="propertyStore.getFuneraires.length" class="reveal">
      <PropertySection
        title="Espaces Funéraires"
        subtitle="Services"
        :items="propertyStore.getFuneraires"
        typeId="Espace funéraire"
      />
    </div>

    <div class="reveal"><HowItWorks /></div>
    <div class="reveal"><AppDownload /></div>
  </div>
</template>
