<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { MapPin, Phone, Calendar, Users, ArrowLeft, Info, Globe, Mail } from 'lucide-vue-next'
import { Button } from '@/components/ui'
import { ApiEndpoints, joinApi } from '@/utils/apiEndpoints'
import { decodeId, encodeId } from '@/utils/urlObfuscator'
import type { AgenceDto, AgenceListEntry } from '@/types/agency'
import DetailShimmer from '@/components/front/DetailShimmer.vue'
import ListingDetailHero from '@/components/front/ListingDetailHero.vue'

definePageMeta({ layout: 'default' })

const route = useRoute()
const router = useRouter()
const config = useRuntimeConfig()

const rawParam = computed(() => String(route.params.id ?? ''))

const { data: payload, pending: isLoading, error } = useFetch<{ data?: AgenceListEntry[] }>(
  () => joinApi(config.public.apiBase as string, ApiEndpoints.agences),
  { key: 'public-agences-detail' }
)

const entry = computed<AgenceListEntry | null>(() => {
  const list = payload.value?.data ?? []
  const param = rawParam.value
  const decoded = decodeId(param)
  const byToken = list.find((row) => Number(row?.agence?.id) === decoded)
  if (byToken) return byToken
  if (/^\d+$/.test(param)) {
    const numeric = Number(param)
    return list.find((row) => Number(row?.agence?.id) === numeric) ?? null
  }
  return null
})

const agence = computed<AgenceDto | null>(() => entry.value?.agence ?? null)

const sites = computed(() => {
  const rows = (entry.value?.site ?? []) as Record<string, unknown>[]
  return rows.map((row) => {
    const vacance = (row.vacance && typeof row.vacance === 'object'
      ? row.vacance
      : {}) as Record<string, unknown>
    const images = Array.isArray(row.image) ? row.image : []
    const first = images[0] && typeof images[0] === 'object'
      ? (images[0] as { path?: string }).path || ''
      : ''
    return {
      id: Number(vacance.id) || 0,
      title: String(vacance.title || 'Séjour'),
      description: String(vacance.description || ''),
      city: String(vacance.cityValue || ''),
      price: vacance.price as number | string | undefined,
      priceCombo: String(vacance.priceCombo || ''),
      cover: first,
    }
  }).filter((site) => site.id > 0)
})

watch(
  [rawParam, agence],
  () => {
    const id = agence.value?.id
    if (id == null) return
    const token = encodeId(id)
    if (rawParam.value !== token) {
      router.replace(`/agences/${token}`)
    }
  },
  { immediate: true }
)

useSeoMeta({
  title: () => agence.value?.name || 'Agence',
  description: () => agence.value?.description || 'Agence partenaire CasaNayo',
})

const goBack = () => router.back()
const isFavorite = ref(false)
const toggleFavorite = () => isFavorite.value = !isFavorite.value

const shareAgency = async () => {
  const title = agence.value?.name || ''
  const url = window.location.href
  const shareText = `Découvrez l'agence ${title} sur CasaNayo. ${url}`
  if (navigator.share) {
    try { await navigator.share({ title, text: shareText, url }) } catch {}
  } else {
    navigator.clipboard.writeText(shareText)
  }
}
</script>

<template>
  <div class="min-h-screen bg-background">
    <Transition name="fade" mode="out-in">
        <div v-if="isLoading && !agence">
            <DetailShimmer type="property" />
        </div>

        <div v-else-if="agence" class="min-h-screen">
             <ListingDetailHero
                :title="agence.name"
                :images="agence.logo ? [agence.logo] : []"
                :location="agence.address || ''"
                badge="Agence partenaire"
                :is-favorite="isFavorite"
                @back="goBack"
                @favorite="toggleFavorite"
                @share="shareAgency"
             />

             <!-- Main Content -->
             <div class="container mx-auto max-w-7xl px-4 pb-24 pt-10 md:px-8 sm:pt-14">
                 <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
                     <!-- Left: Agency Description & Sites -->
                     <div class="lg:col-span-2 space-y-12">
                         <!-- Description Card -->
                         <div class="bg-white rounded-[2.5rem] border border-border/40 shadow-sm p-8 md:p-10 relative overflow-hidden group">
                             <div class="absolute top-0 right-0 size-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-primary/10 transition-colors"></div>
                             <h2 class="text-3xl font-black mb-6 flex items-center gap-4 text-slate-800">
                                 <div class="size-10 rounded-xl bg-primary flex items-center justify-center">
                                     <Info class="h-6 w-6 text-white" />
                                 </div>
                                 À propos de l'agence
                             </h2>
                             <p class="text-slate-600 text-xl leading-relaxed font-medium">
                                 {{ agence.description }}
                             </p>
                         </div>

                         <!-- Sites/Vacances Section -->
                         <div v-if="sites.length" class="space-y-8">
                             <div class="flex items-end justify-between px-2">
                                <h2 class="text-3xl font-black text-slate-800">Nos Offres & Séjours</h2>
                                <span class="text-sm font-bold text-muted-foreground bg-muted px-4 py-1.5 rounded-full">{{ sites.length }} séjours disponibles</span>
                             </div>

                             <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <NuxtLink
                                    v-for="s in sites"
                                    :key="s.id"
                                    :to="`/vacances/${encodeId(s.id)}`"
                                    class="group bg-white rounded-[2.5rem] border border-border/40 overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2 hover:border-primary/20 flex flex-col"
                                >
                                        <div class="h-56 relative overflow-hidden bg-muted">
                                            <img
                                                v-if="s.cover"
                                                :src="s.cover"
                                                alt=""
                                                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                            <div v-if="s.city" class="absolute bottom-4 left-4">
                                                <div class="bg-primary px-3 py-1 rounded-lg text-white text-[10px] font-black tracking-widest uppercase">
                                                    {{ s.city }}
                                                </div>
                                            </div>
                                        </div>

                                        <div class="p-6 flex-1 flex flex-col gap-4">
                                            <div class="flex-1 space-y-2">
                                                <h3 class="text-xl font-black leading-tight text-slate-800 group-hover:text-primary transition-colors uppercase">
                                                    {{ s.title }}
                                                </h3>
                                                <p class="line-clamp-2 text-sm text-slate-500 font-medium">
                                                    {{ s.description }}
                                                </p>
                                            </div>

                                            <div class="flex items-center justify-between pt-4 border-t border-slate-50">
                                                <div>
                                                    <p class="text-xs font-black text-slate-400 uppercase tracking-widest mb-0.5">À partir de</p>
                                                    <p class="text-2xl font-black text-primary">
                                                        {{ s.price }}<span class="text-base ml-0.5">$</span>
                                                        <span v-if="s.priceCombo" class="text-[10px] font-bold text-slate-400 ml-1 uppercase">/ {{ s.priceCombo }}</span>
                                                    </p>
                                                </div>
                                                <div class="size-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all text-slate-400">
                                                    <ArrowLeft class="size-5 rotate-180" />
                                                </div>
                                            </div>
                                        </div>
                                </NuxtLink>
                             </div>
                         </div>
                     </div>

                     <!-- Right Sidebar: Contacts -->
                     <div class="space-y-6">
                        <div class="sticky top-32 space-y-6">
                            <!-- Contact Card -->
                            <div class="bg-white rounded-2xl p-8 border border-slate-100 shadow-xl text-slate-800 relative overflow-hidden group">
                                <div class="absolute -right-8 -top-8 size-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all"></div>
                                <h3 class="text-2xl font-black mb-8 relative z-10">Contact Direct</h3>
                                
                                <div class="space-y-6 relative z-10">
                                    <div v-if="agence.phone1" class="flex items-center gap-4 group/item">
                                        <div class="size-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover/item:bg-primary transition-colors">
                                            <Phone class="size-6 text-primary group-hover/item:text-white" />
                                        </div>
                                        <div class="flex-1">
                                            <p class="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] mb-0.5">Téléphone Principal</p>
                                            <a :href="`tel:${agence.phone1}`" class="font-bold text-lg hover:text-primary transition-colors">{{ agence.phone1 }}</a>
                                        </div>
                                    </div>

                                    <div v-if="agence.phone2" class="flex items-center gap-4 group/item">
                                        <div class="size-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover/item:bg-primary transition-colors">
                                            <Phone class="size-6 text-primary group-hover/item:text-white" />
                                        </div>
                                        <div class="flex-1">
                                            <p class="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] mb-0.5">Téléphone Secondaire</p>
                                            <a :href="`tel:${agence.phone2}`" class="font-bold text-lg hover:text-primary transition-colors">{{ agence.phone2 }}</a>
                                        </div>
                                    </div>

                                    <div class="flex items-start gap-4 group/item">
                                        <div class="size-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover/item:bg-primary transition-colors">
                                            <MapPin class="size-6 text-primary group-hover/item:text-white" />
                                        </div>
                                        <div class="flex-1">
                                            <p class="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] mb-0.5">Localisation</p>
                                            <p class="font-bold text-sm leading-relaxed text-slate-600">{{ agence.address }}</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="mt-10 pt-8 border-t border-slate-50 relative z-10">
                                     <Button class="w-full h-14 rounded-xl bg-primary hover:bg-primary/90 text-white font-black text-lg shadow-xl shadow-primary/20 transition-all hover:-translate-y-1">
                                         Contacter l'agence
                                     </Button>
                                </div>
                            </div>
                        </div>
                     </div>
                 </div>
             </div>
        </div>

        <div v-else-if="error || !agence" class="min-h-screen flex items-center justify-center px-4 bg-slate-50">
             <div class="max-w-md w-full p-12 bg-white rounded-[3rem] border border-border shadow-2xl text-center">
                 <h2 class="text-3xl font-black mb-3 text-slate-800">Oups !</h2>
                 <p class="text-slate-500 mb-8 font-medium leading-relaxed">Impossible de charger les informations de cette agence pour le moment. Veuillez réessayer plus tard.</p>
                 <Button @click="goBack" class="w-full h-14 rounded-2xl font-black">Retourner à la liste</Button>
             </div>
        </div>
    </Transition>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
