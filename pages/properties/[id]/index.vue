<script setup lang="ts">
import { BedDouble, Bath, Maximize, Calendar, CheckCircle2, Zap, Droplets, ChefHat, Sofa, Briefcase, DoorOpen, Users, FileText, Hotel } from 'lucide-vue-next'
import { Button } from '@/components/ui'
import { usePropertyStore } from '@/stores/properties'
import { useAuthStore } from '@/stores/auth'
import { openPhotoLightbox } from '@/composables/usePhotoLightbox'
import { normalizeBureau, normalizeFestive, normalizeFuneraire, normalizeTerrain, normalizeHotel, normalizeStandardProperty } from '@/utils/propertyNormalizer'
import { toast } from 'vue-sonner'
import type { AnyPropertyResponse, NormalizedProperty } from '@/types/property'

import CasaLoader from '@/components/ui/CasaLoader.vue'
import PropertyVisitModal from '@/components/modals/PropertyVisitModal.vue'
import DetailShimmer from '@/components/front/DetailShimmer.vue'
import ListingDetailHero from '@/components/front/ListingDetailHero.vue'
import { encodeId, decodeId } from '@/utils/urlObfuscator'
import { normalizeListingKind } from '@/utils/propertyLink'
import { collectHotelRoomsForOffer, lowestHotelRoomOffer, resolveHotelRoomPrice } from '@/utils/hotelStartingPrice'
import { ShieldCheck, Calendar as CalendarIcon, Loader2 } from 'lucide-vue-next'
import { ApiEndpoints, joinApi } from '@/utils/apiEndpoints'
import { formatCurrency } from '@/utils/currency'
import { trackListingView } from '@/composables/useGoogleAnalytics'
import { openPropertyUrl, shareMessage } from '@/utils/openListingLink'

definePageMeta({
  layout: 'default'
})

const route = useRoute()
const router = useRouter()
const config = useRuntimeConfig()
const propertyStore = usePropertyStore()
const authStore = useAuthStore()
const propertyId = computed(() => decodeId(route.params.id as string))
const listingKind = computed(() => normalizeListingKind(route.query.kind as string | undefined))

// Local ref to store data fetched specifically for this page
const fetchedProperty = ref<AnyPropertyResponse | null>(null)

// Try to get from store first (cached)
const rawProperty = computed<AnyPropertyResponse | undefined>(() => 
  fetchedProperty.value || propertyStore.getPropertyById(propertyId.value, listingKind.value)
)

const { pending: isLoading } = useAsyncData(
  () => `property-detail-${listingKind.value || 'any'}-${propertyId.value}`,
  async () => {
    const apiBase = config.public.apiBase as string
    const id = propertyId.value
    const kind = listingKind.value
    fetchedProperty.value = null

    // Prefer cache — avoid reloading entire catalogs on every detail visit.
    const cached = propertyStore.getPropertyById(id, kind || undefined)
    if (cached) {
      fetchedProperty.value = cached
      if (kind === 'hotel' || ('hotel' in cached)) {
        void propertyStore.fetchHotelRooms(apiBase)
      }
      return true
    }

    if (kind && kind !== 'property') {
      if (kind === 'hotel') await propertyStore.fetchHotels(apiBase, { includeRooms: true })
      else if (kind === 'festive') await propertyStore.fetchFestives(apiBase)
      else if (kind === 'funeraire') await propertyStore.fetchFuneraires(apiBase)
      else if (kind === 'bureau') await propertyStore.fetchBureaux(apiBase)
      else if (kind === 'terrain') await propertyStore.fetchTerrains(apiBase)
      fetchedProperty.value = propertyStore.getPropertyById(id, kind) ?? null
      return true
    }

    try {
      const data = await $fetch<any>(joinApi(apiBase, `${ApiEndpoints.properties}/${id}`), { timeout: 12000 })
      if (data && data.properties) {
        fetchedProperty.value = data.properties as AnyPropertyResponse
        return true
      }
    } catch (e) {
      console.error('Failed to fetch property details:', e)
    }

    if (!fetchedProperty.value) {
      // Fallback: only fetch missing catalogs (cache-aware in the store).
      await Promise.all([
        propertyStore.fetchBureaux(apiBase),
        propertyStore.fetchFestives(apiBase),
        propertyStore.fetchFuneraires(apiBase),
        propertyStore.fetchTerrains(apiBase),
        propertyStore.fetchHotels(apiBase, { includeRooms: false }),
        propertyStore.fetchProperties(apiBase),
      ])
      const fromStore = propertyStore.getPropertyById(id)
      if (fromStore) fetchedProperty.value = fromStore
    }
    return true
  },
  {
    lazy: true,
    server: false,
    watch: [propertyId, listingKind],
  }
)

const hotelStarting = computed(() => {
  const current = property.value
  if (!current?.isHotel) return null
  return lowestHotelRoomOffer(
    collectHotelRoomsForOffer(
      (current.hotelChambres || []).map((c) => ({ chambre: c })),
      propertyStore.hotelRooms,
      Number(current.id),
    ),
  )
})

// Normalize property for display
const property = computed<NormalizedProperty | null>(() => {
  const raw = rawProperty.value
  if (!raw) return null
  
  try {
    // Use type-safe normalizers
    if ('bureau' in raw) return normalizeBureau(raw)
    if ('festive' in raw) return normalizeFestive(raw)
    if ('funeraire' in raw) return normalizeFuneraire(raw)
    if ('terrain' in raw) return normalizeTerrain(raw)
    if ('hotel' in raw) return normalizeHotel(raw)
    if ('property' in raw) return normalizeStandardProperty(raw)
    
    return null
  } catch (error) {
    console.error('Failed to normalize property:', error)
    return null
  }
})

function knownUtility(value: number | null | undefined) {
  return value === 80 || value === 60 || value === 40 || value === 20
}

function utilityLabel(value: number | null | undefined, info: string) {
  return knownUtility(value) ? info : 'Non renseigné'
}

const listingViewSent = ref(false)
watch(property, (item) => {
  if (!item || listingViewSent.value) return
  listingViewSent.value = true
  trackListingView({
    id: item.id,
    title: item.title,
    currency: item.currencyCode,
    location: item.city || item.location,
    category: item.type,
    transactionType: item.transactionType,
  })
})

const heroBadge = computed(() => {
  const p = property.value
  if (!p) return ''
  if (p.isHotel) return 'Hébergement'
  if (p.isTerrain) return 'Terrain'
  if (p.isBureau) return 'Bureau'
  if (p.isFestive) return 'Salle de fête'
  if (p.isFuneraire) return 'Espace funéraire'
  return p.type || p.status || ''
})

const heroPriceHint = computed(() => {
  const p = property.value
  if (!p) return ''
  if (p.isHotel && hotelStarting.value) return `À partir de ${hotelStarting.value.formatted} / nuit`
  if (p.hideListingPrice) return ''
  if (isPropertyTaken.value) {
    return (p.transactionType === 'location' || p.transactionType === 'louer') ? 'Déjà pris' : 'Vendu'
  }
  const price = String(p.price || '').trim()
  if (!price || price === '—') return ''
  return `${price}${p.frequency || ''}`
})

const showLightbox = (index: number) => {
  openPhotoLightbox(property.value?.images || [], index)
}

const showProfileImage = () => {
  if (property.value?.agent?.profileImage) {
    openPhotoLightbox([property.value.agent.profileImage], 0)
  }
}

const goBack = () => {
  router.push('/properties')
}

// Favorites / Share
const isFavorite = ref(false)
const toggleFavorite = () => isFavorite.value = !isFavorite.value

const shareProperty = async () => {
  const title = property.value?.title || ''
  const address = property.value?.fullAddress || property.value?.location || ''
  const price = property.value?.hideListingPrice ? '' : property.value?.price || ''
  const url = openPropertyUrl(propertyId.value, listingKind.value || 'property')
  const shareText = shareMessage([title, address, price], url)

  if (navigator.share) {
    try {
        await navigator.share({
            title: title,
            text: shareText,
        })
    } catch (err) { console.log('Share canceled') }
  } else {
    navigator.clipboard.writeText(shareText)
    alert('Lien et présentation copiés !')
  }
}

const isPropertyTaken = computed(() => property.value?.sold === true)

const contactAgent = () => {
    if (isPropertyTaken.value) {
        return
    }
    if (property.value?.isHotel) {
        return
    }
    if (!authStore.isAuthenticated) {
        return navigateTo(`/login?reason=reservation&redirect=${route.fullPath}`)
    }
    if (!authStore.user?.premium) {
        toast.info("Abonnement requis", { 
            description: "Un abonnement Premium est nécessaire pour effectuer une réservation." 
        })
        return navigateTo('/compte/abonnement')
    }
    visitChambreId.value = null
    visitChambreTitleStr.value = ''
    isVisitModalOpen.value = true
}

// Modal State
const isVisitModalOpen = ref(false)
/** Réservation hôtel : id chambre (null = visite bien classique) */
const visitChambreId = ref<number | null>(null)
const visitChambreTitleStr = ref('')

function onVisitModalClose() {
    isVisitModalOpen.value = false
    visitChambreId.value = null
    visitChambreTitleStr.value = ''
}

</script>

<template>
  <div class="min-h-screen bg-background">
      
    <!-- 1. LOADING STATE -->
    <Transition name="fade" mode="out-in">
        <div v-if="!property && isLoading">
            <DetailShimmer type="property" />
        </div>

        <!-- 2. MAIN CONTENT -->
        <div v-else-if="property" class="min-h-screen">

        <ListingDetailHero
            :title="property.title"
            :images="property.images || []"
            :location="property.fullAddress || property.location"
            :badge="heroBadge"
            :price-hint="heroPriceHint"
            :is-favorite="isFavorite"
            @back="goBack"
            @favorite="toggleFavorite"
            @share="shareProperty"
            @open="showLightbox"
        />

        <!-- Main Content Area -->
        <section class="relative z-30 py-10 sm:py-14">
            <div class="container mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    <!-- Left Column -->
                    <div class="lg:col-span-2 space-y-12">
                        
                        <!-- Stats Grid Cards -->
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <!-- Residential Stats -->
                            <template v-if="property.isResidential">
                                <div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group">
                                    <BedDouble class="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                    <span class="text-2xl font-black">{{ property.beds }}</span>
                                    <span class="text-xs text-muted-foreground uppercase tracking-wide">Chambres</span>
                                </div>
                                <div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group">
                                    <Bath class="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                    <span class="text-2xl font-black">{{ property.baths }}</span>
                                    <span class="text-xs text-muted-foreground uppercase tracking-wide">Salles de bain</span>
                                </div>
                                <div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group">
                                    <ChefHat class="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                    <span class="text-2xl font-black">{{ property.kitchen }}</span>
                                    <span class="text-xs text-muted-foreground uppercase tracking-wide">Cuisines</span>
                                </div>
                                <div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group">
                                    <Maximize class="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                    <span class="text-xl font-black">{{ property.area }}</span>
                                    <span class="text-xs text-muted-foreground uppercase tracking-wide">Surface</span>
                                </div>
                                <div v-if="property.guarantee" class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group">
                                    <ShieldCheck class="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                    <span class="text-xl font-black">{{ property.guarantee }} mois</span>
                                    <span class="text-xs text-muted-foreground uppercase tracking-wide">Garantie</span>
                                </div>
                            </template>

                            <!-- Bureau Stats -->
                            <template v-else-if="property.isBureau">
                                <div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group">
                                    <Briefcase class="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                    <span class="text-xl font-black">{{ property.numberPiece }}</span>
                                    <span class="text-xs text-muted-foreground uppercase tracking-wide">Pièces</span>
                                </div>
                                <div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group">
                                    <Users class="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                    <span class="text-xl font-black">{{ property.roomMeet }}</span>
                                    <span class="text-xs text-muted-foreground uppercase tracking-wide">Réunions</span>
                                </div>
                                <!-- Equippé (Boolean) -->
                                <div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group">
                                     <component 
                                        :is="property.isEquipped ? CheckCircle2 : XCircle" 
                                        class="h-6 w-6 group-hover:scale-110 transition-transform"
                                        :class="property.isEquipped ? 'text-green-500' : 'text-muted-foreground'"
                                     />
                                    <span class="text-xl font-black">{{ property.isEquipped ? 'Oui' : 'Non' }}</span>
                                    <span class="text-xs text-muted-foreground uppercase tracking-wide">Meublé</span>
                                </div>
                                <div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group">
                                    <Maximize class="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                    <span class="text-lg font-black">{{ property.area || '-' }}</span>
                                    <span class="text-xs text-muted-foreground uppercase tracking-wide">Surface</span>
                                </div>
                            </template>

                            <!-- Hotel — pas de stats prix au niveau établissement -->
                            <template v-else-if="property.isHotel">
                                 <div class="col-span-4 flex flex-col items-center justify-center gap-2 rounded-2xl bg-muted/20 p-6 text-center sm:flex-row sm:text-left">
                                      <Hotel class="h-8 w-8 shrink-0 text-primary" />
                                      <div>
                                        <p class="font-semibold text-foreground">Tarifs par chambre</p>
                                        <p class="text-sm text-muted-foreground">
                                          {{ property.hotelChambres?.length ? `${property.hotelChambres.length} offre(s) ci-dessous.` : 'Les chambres disponibles apparaissent sous la description.' }}
                                        </p>
                                      </div>
                                      <a
                                        v-if="property.hotelChambres?.length"
                                        href="#chambres-hotel"
                                        class="ml-auto shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:opacity-90"
                                      >
                                        Voir les chambres
                                      </a>
                                 </div>
                            </template>
                            
                            <!-- Event/Funeraire Stats -->
                            <template v-else-if="property.isEvent || property.isFuneraire || property.isFestive">
                                <div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group">
                                    <Users class="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                    <span class="text-2xl font-black">{{ property.capacity }}</span>
                                    <span class="text-xs text-muted-foreground uppercase tracking-wide">Capacité</span>
                                </div>
                                 <div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group">
                                    <Maximize class="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                    <span class="text-xl font-black">{{ property.area || '-' }}</span>
                                    <span class="text-xs text-muted-foreground uppercase tracking-wide">Surface</span>
                                </div>
                            </template>

                             <!-- Terrain -->
                            <template v-else-if="property.isTerrain">
                                <div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group">
                                    <Maximize class="h-6 w-6 text-primary group-hover:scale-110 transition-transform" />
                                    <span class="text-2xl font-black">{{ property.area }}</span>
                                    <span class="text-xs text-muted-foreground uppercase tracking-wide">Surface Totale</span>
                                </div>
                            </template>

                        </div>

                        <!-- Adresse -->
                        <div
                            v-if="property.streetAddress || property.quartier || property.commune || property.city || property.country"
                            class="bg-card rounded-3xl p-8 border border-border/50 shadow-sm"
                        >
                            <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
                                <MapPin class="h-6 w-6 text-primary" />
                                Adresse
                            </h2>
                            <dl class="grid gap-4 sm:grid-cols-2">
                                <div v-if="property.streetAddress">
                                    <dt class="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Adresse</dt>
                                    <dd class="mt-1 text-base font-semibold text-foreground">{{ property.streetAddress }}</dd>
                                </div>
                                <div v-if="property.quartier">
                                    <dt class="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Quartier</dt>
                                    <dd class="mt-1 text-base font-semibold text-foreground">{{ property.quartier }}</dd>
                                </div>
                                <div v-if="property.commune">
                                    <dt class="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Commune</dt>
                                    <dd class="mt-1 text-base font-semibold text-foreground">{{ property.commune }}</dd>
                                </div>
                                <div v-if="property.city">
                                    <dt class="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Ville</dt>
                                    <dd class="mt-1 text-base font-semibold text-foreground">{{ property.city }}</dd>
                                </div>
                                <div v-if="property.country">
                                    <dt class="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Pays</dt>
                                    <dd class="mt-1 text-base font-semibold text-foreground">{{ property.country }}</dd>
                                </div>
                            </dl>
                        </div>

                        <!-- Description -->
                        <div class="bg-card rounded-3xl p-8 border border-border/50 shadow-sm">
                            <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
                                <FileText class="h-6 w-6 text-primary" /> 
                                Description
                            </h2>
                            <div class="prose dark:prose-invert max-w-none text-muted-foreground leading-relaxed whitespace-pre-line">
                                {{ property.description }}
                            </div>
                        </div>

                        <!-- Chambres (hôtel) -->
                        <div
          v-if="property.isHotel && property.hotelChambres?.length"
          id="chambres-hotel"
          class="scroll-mt-24 space-y-6"
        >
          <h2 class="flex items-center gap-2 text-2xl font-bold">
            <Hotel class="h-7 w-7 text-primary" />
            Chambres & tarifs
          </h2>
          <div class="grid items-stretch gap-6 sm:grid-cols-2">
            <NuxtLink
              v-for="ch in property.hotelChambres"
              :key="ch.id"
              :to="`/properties/${route.params.id}/chambres/${encodeId(ch.id)}`"
              class="group flex h-full flex-col overflow-hidden rounded-3xl border border-border/50 bg-card text-left shadow-sm transition hover:ring-2 hover:ring-primary/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div class="h-52 w-full shrink-0 overflow-hidden bg-muted">
                <img
                  v-if="ch.image"
                  :src="ch.image"
                  alt=""
                  class="h-full w-full object-cover"
                />
                <div v-else class="flex h-full w-full items-center justify-center text-muted-foreground/40">
                  <BedDouble class="h-12 w-12" />
                </div>
              </div>
              <div class="flex min-h-[11.5rem] flex-1 flex-col gap-2 p-5">
                <h3 class="line-clamp-1 text-lg font-bold group-hover:text-primary">{{ ch.title }}</h3>
                <p class="line-clamp-3 min-h-[3.75rem] text-sm text-muted-foreground">{{ ch.description }}</p>
                <p class="text-xs font-medium text-primary">Voir le détail →</p>
                <div class="mt-auto flex flex-wrap items-end justify-between gap-2 border-t border-border/50 pt-4">
                  <div>
                    <span class="text-xs text-muted-foreground">À partir de</span>
                    <p class="text-2xl font-black text-primary">
                      <template v-if="resolveHotelRoomPrice(ch) > 0">
                        {{ formatCurrency(resolveHotelRoomPrice(ch), ch.currencyLabel) }}
                        <span class="text-sm font-semibold text-muted-foreground"> / nuit</span>
                      </template>
                      <template v-else>—</template>
                    </p>
                  </div>
                  <span v-if="ch.priceHeure" class="max-w-[50%] text-right text-xs text-muted-foreground">{{ ch.priceHeure }}</span>
                </div>
              </div>
            </NuxtLink>
          </div>
        </div>
        <div
          v-else-if="property.isHotel"
          class="rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground"
        >
          Aucune chambre publiée pour cet établissement pour le moment.
        </div>

                        <!-- Features -->
                        <div v-if="property.features && property.features.length > 0">
                            <h2 class="text-2xl font-bold mb-6">Caractéristiques</h2>
                            <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <div v-for="feature in property.features" :key="feature" class="flex items-center gap-3 p-4 bg-muted/30 rounded-xl border border-border/50">
                                    <CheckCircle2 class="h-5 w-5 text-primary flex-shrink-0" />
                                    <span class="font-medium">{{ feature }}</span>
                                </div>
                            </div>
                        </div>

                     <!-- Utilities (pas pour les hôtels — non pertinent) -->
                     <!-- Utilities -->
                     <div v-if="!property.isHotel && (property.electricity > 0 || property.water > 0)" class="grid grid-cols-1 gap-6 md:grid-cols-2">
                         <div v-if="property.electricity > 0" class="bg-card rounded-3xl p-6 border border-border/50 shadow-sm flex items-center gap-4">
                             <div class="w-14 h-14 rounded-full bg-yellow-500/10 flex items-center justify-center">
                                 <Zap class="h-7 w-7 text-yellow-600" />
                             </div>
                             <div>
                                 <p class="text-sm text-muted-foreground font-medium uppercase tracking-wide">ÉLECTRICITÉ ({{property.electricity}}%)</p>
                                 <p class="text-lg font-bold" :class="property.electricityColor">{{ property.electricityInfo }}</p>
                             </div>
                         </div>
                         <div v-if="property.water > 0" class="bg-card rounded-3xl p-6 border border-border/50 shadow-sm flex items-center gap-4">
                             <div class="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center">
                                 <Droplets class="h-7 w-7 text-blue-600" />
                             </div>
                             <div>
                                 <p class="text-sm text-muted-foreground font-medium uppercase tracking-wide">EAU ({{property.water}}%)</p>
                                 <p class="text-lg font-bold" :class="property.waterColor">{{ property.waterInfo }}</p>
                             </div>
                         </div>
                     </div>

                 </div>

                 <!-- Right Column (Sticky) -->
                 <div class="space-y-6">
                     <div class="sticky top-32 space-y-6">
                         <!-- Agent Card -->
                         <div class="bg-card rounded-3xl p-6 border border-border/50 shadow-lg">
                             <div class="text-center mb-6">
                                 <div @click="showProfileImage" class="w-24 h-24 mx-auto rounded-full p-1 border-2 border-primary mb-3 relative cursor-pointer hover:scale-105 transition-transform group/profile">
                                     <img :src="property.agent.profileImage || property.agent.avatar" class="w-full h-full rounded-full object-cover" />
                                     <div class="absolute inset-0 rounded-full bg-black/10 opacity-0 group-hover/profile:opacity-100 transition-opacity flex items-center justify-center">
                                          <Maximize class="h-6 w-6 text-white drop-shadow-md" />
                                     </div>
                                     <div class="absolute bottom-1 right-1 bg-green-500 rounded-full p-1 border-2 border-card text-white">
                                         <CheckCircle2 class="h-3 w-3" />
                                     </div>
                                 </div>
                                 <h3 class="text-xl font-bold mb-1">{{ property.agent.name }}</h3>
                             </div>
                             
                             <div class="space-y-4">
                                 <p
                                   v-if="property.isHotel"
                                   class="rounded-xl border border-dashed border-border bg-muted/40 px-4 py-3 text-center text-sm text-muted-foreground"
                                 >
                                   Les réservations se font <span class="font-semibold text-foreground">par chambre</span> — ouvrez une chambre ci-dessous puis réservez.
                                 </p>
                                 <Button
                                     v-else
                                     :disabled="isPropertyTaken"
                                     :title="isPropertyTaken ? 'Ce bien n’est plus disponible' : undefined"
                                     @click="contactAgent"
                                     class="w-full rounded-xl h-14 font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none"
                                 >
                                     <Calendar class="mr-2 h-5 w-5" />
                                     {{ isPropertyTaken ? 'Indisponible' : 'Programmer une visite' }}
                                 </Button>
                             </div>

                             <div class="mt-8 pt-6 border-t border-border/50">
                                 <div class="flex items-center justify-between text-sm text-muted-foreground">
                                     <div class="flex items-center gap-2">
                                         <Calendar class="h-4 w-4" />
                                         <span>Publié le</span>
                                     </div>
                                     <span class="font-medium text-foreground">{{ property.createdAt }}</span>
                                 </div>
                             </div>
                         </div>
                     </div>
                 </div>
             </div>
          </div>
       </section>
        </div>
    </Transition>

      <!-- Visit Modal -->
      <PropertyVisitModal 
         :isOpen="isVisitModalOpen"
         :propertyId="propertyId"
         :chambre-id="visitChambreId"
         :property-title="visitChambreId != null ? visitChambreTitleStr : property?.title || ''"
         :property-type="property?.type || ''"
         @close="onVisitModalClose"
      />

  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
