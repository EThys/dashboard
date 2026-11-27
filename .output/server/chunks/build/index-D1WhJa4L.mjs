import { _ as __nuxt_component_0 } from './nuxt-link-kZaXe760.mjs';
import { defineComponent, computed, ref, watch, resolveComponent, mergeProps, unref, createVNode, resolveDynamicComponent, withCtx, openBlock, createBlock, toDisplayString, Fragment, createTextVNode, createCommentVNode, reactive, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderVNode, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { BedDouble, Bath, ChefHat, Maximize, ShieldCheck, Briefcase, Users, CheckCircle2, Hotel, FileText, Zap, Droplets, Calendar, X, CalendarDays, Clock3, Loader2 } from 'lucide-vue-next';
import { _ as _sfc_main$3 } from './Button-B_RLy27J.mjs';
import { x as useRoute, a as useRouter, f as usePropertyStore, w as useAuthStore, j as joinApi, A as ApiEndpoints, m as lowestHotelRoomOffer, l as collectHotelRoomsForOffer, v as resolveHotelRoomPrice, k as formatCurrency, c as useRuntimeConfig, n as navigateTo } from './server.mjs';
import { o as openPhotoLightbox } from './usePhotoLightbox-7CB3ojQl.mjs';
import { n as normalizeBureau, a as normalizeFestive, b as normalizeFuneraire, c as normalizeTerrain, d as normalizeHotel, e as normalizeStandardProperty } from './propertyNormalizer-CyUBW8_R.mjs';
import { t as toast } from './index-DJGQOf1Z.mjs';
import { _ as _sfc_main$6 } from './Label-Dli5dl6O.mjs';
import { _ as _sfc_main$5 } from './CompactTimeSelect-UfFi9Yw-.mjs';
import { _ as _sfc_main$4 } from './StayDayPicker-Dqkdw8F3.mjs';
import { u as useReservationStore } from './reservations-7sjTCzdS.mjs';
import { D as DetailShimmer } from './DetailShimmer-CLyifArY.mjs';
import { _ as _sfc_main$2 } from './ListingDetailHero-at7N63Bc.mjs';
import { d as decodeId, e as encodeId } from './urlObfuscator-B34PnJ0V.mjs';
import { n as normalizeListingKind } from './propertyLink-DjylkIdD.mjs';
import { t as trackListingView } from './useGoogleAnalytics-DUKqbrzA.mjs';
import { a as openPropertyUrl, s as shareMessage } from './openListingLink-UP60yfaJ.mjs';
import { u as useAsyncData } from './asyncData-9uuHQalb.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'class-variance-authority';
import 'clsx';
import 'tailwind-merge';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';
import 'pinia';
import 'vue-router';
import '@tanstack/vue-query';
import './transactionDisplay-GAAD372w.mjs';
import './hotelTimeline-V9VpsAu-.mjs';
import './partyExtract-C97-iyVh.mjs';
import './apiListResponse-BRFNgDZl.mjs';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "PropertyVisitModal",
  __ssrInlineRender: true,
  props: {
    isOpen: { type: Boolean },
    propertyId: {},
    propertyTitle: {},
    propertyType: {},
    chambreId: {}
  },
  emits: ["close", "success"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    useReservationStore();
    useAuthStore();
    const isLoading = ref(false);
    const isHotelRoom = computed(() => props.chambreId != null);
    const step = ref(1);
    const form = reactive({
      date: "",
      time: "10:00:00",
      message: ""
    });
    watch(
      () => props.isOpen,
      (open) => {
        if (!open) return;
        step.value = 1;
        form.date = "";
        form.time = isHotelRoom.value ? "14:00:00" : "10:00:00";
        form.message = "";
      }
    );
    function formatDay(iso) {
      if (!iso) return "\u2014";
      return (/* @__PURE__ */ new Date(`${iso}T12:00:00`)).toLocaleDateString("fr-FR", {
        weekday: "short",
        day: "numeric",
        month: "short"
      });
    }
    function shortTime(value) {
      const [h2 = "00", m = "00"] = String(value || "").split(":");
      return `${h2.padStart(2, "0")}:${m.padStart(2, "0")}`;
    }
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.isOpen) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4" }, _attrs))}><div class="absolute inset-0 bg-black/60 backdrop-blur-md"></div><div class="relative max-h-[94vh] w-full overflow-y-auto rounded-t-[1.75rem] bg-background shadow-2xl sm:max-w-lg sm:rounded-[1.75rem]"><div class="sticky top-0 z-10 flex items-center justify-between border-b border-border/50 bg-background/95 px-5 py-4 backdrop-blur"><div><h2 class="text-lg font-black">${ssrInterpolate(__props.chambreId != null ? "R\xE9server cette chambre" : "Programmer une visite")}</h2><p class="text-xs font-bold uppercase tracking-widest text-primary">${ssrInterpolate(__props.propertyTitle)}</p></div><button type="button" class="rounded-xl p-2 text-muted-foreground hover:bg-muted">`);
        _push(ssrRenderComponent(unref(X), { class: "h-5 w-5" }, null, _parent));
        _push(`</button></div><form class="space-y-5 px-5 py-5"><div class="flex gap-2"><button type="button" class="${ssrRenderClass([unref(step) === 1 ? "border-primary/40 bg-primary/10" : "border-border/60", "flex-1 rounded-2xl border px-3 py-2 text-left text-xs font-bold transition"])}"> 1 \xB7 Date </button><button type="button" class="${ssrRenderClass([unref(step) === 2 ? "border-primary/40 bg-primary/10" : "border-border/60", "flex-1 rounded-2xl border px-3 py-2 text-left text-xs font-bold transition"])}"${ssrIncludeBooleanAttr(!unref(form).date) ? " disabled" : ""}> 2 \xB7 Heure </button></div>`);
        if (unref(step) === 1) {
          _push(`<div class="space-y-3"><div class="flex items-center gap-2 text-sm font-bold">`);
          _push(ssrRenderComponent(unref(CalendarDays), { class: "h-4 w-4 text-primary" }, null, _parent));
          _push(` Date souhait\xE9e </div>`);
          _push(ssrRenderComponent(_sfc_main$4, {
            modelValue: unref(form).date,
            "onUpdate:modelValue": ($event) => unref(form).date = $event
          }, null, _parent));
          _push(ssrRenderComponent(unref(_sfc_main$3), {
            type: "button",
            class: "h-12 w-full rounded-xl font-bold",
            disabled: !unref(form).date,
            onClick: ($event) => step.value = 2
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Continuer `);
              } else {
                return [
                  createTextVNode(" Continuer ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else {
          _push(`<div class="space-y-4"><div class="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3 text-sm"><p class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Date</p><p class="font-bold">${ssrInterpolate(formatDay(unref(form).date))} \xB7 ${ssrInterpolate(shortTime(unref(form).time))}</p></div><div class="space-y-2"><div class="flex items-center gap-2 text-sm font-bold">`);
          _push(ssrRenderComponent(unref(Clock3), { class: "h-4 w-4 text-primary" }, null, _parent));
          _push(` ${ssrInterpolate(unref(isHotelRoom) ? "Heure d\u2019arriv\xE9e" : "Heure de visite")}</div>`);
          _push(ssrRenderComponent(_sfc_main$5, {
            modelValue: unref(form).time,
            "onUpdate:modelValue": ($event) => unref(form).time = $event
          }, null, _parent));
          _push(`</div><div class="space-y-2">`);
          _push(ssrRenderComponent(unref(_sfc_main$6), { class: "text-[10px] font-black uppercase tracking-widest text-muted-foreground" }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Message`);
              } else {
                return [
                  createTextVNode("Message")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`<textarea class="min-h-[88px] w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm"${ssrRenderAttr("placeholder", __props.chambreId != null ? "Pr\xE9cisez votre s\xE9jour\u2026" : "Je souhaite visiter ce bien\u2026")}>${ssrInterpolate(unref(form).message)}</textarea></div><div class="flex gap-3">`);
          _push(ssrRenderComponent(unref(_sfc_main$3), {
            type: "button",
            variant: "ghost",
            class: "h-12 flex-1 rounded-xl font-bold",
            onClick: ($event) => step.value = 1
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Retour `);
              } else {
                return [
                  createTextVNode(" Retour ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(unref(_sfc_main$3), {
            type: "submit",
            class: "h-12 flex-[2] rounded-xl font-bold",
            disabled: unref(isLoading) || !unref(form).date
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                if (unref(isLoading)) {
                  _push2(ssrRenderComponent(unref(Loader2), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
                _push2(` ${ssrInterpolate(__props.chambreId != null ? "Envoyer la demande" : "Valider la visite")}`);
              } else {
                return [
                  unref(isLoading) ? (openBlock(), createBlock(unref(Loader2), {
                    key: 0,
                    class: "mr-2 h-4 w-4 animate-spin"
                  })) : createCommentVNode("", true),
                  createTextVNode(" " + toDisplayString(__props.chambreId != null ? "Envoyer la demande" : "Valider la visite"), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div></div>`);
        }
        _push(`</form></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/modals/PropertyVisitModal.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const router = useRouter();
    const config = useRuntimeConfig();
    const propertyStore = usePropertyStore();
    const authStore = useAuthStore();
    const propertyId = computed(() => decodeId(route.params.id));
    const listingKind = computed(() => normalizeListingKind(route.query.kind));
    const fetchedProperty = ref(null);
    const rawProperty = computed(
      () => fetchedProperty.value || propertyStore.getPropertyById(propertyId.value, listingKind.value)
    );
    const { pending: isLoading } = useAsyncData(
      () => `property-detail-${listingKind.value || "any"}-${propertyId.value}`,
      async () => {
        var _a;
        const apiBase = config.public.apiBase;
        const id = propertyId.value;
        const kind = listingKind.value;
        fetchedProperty.value = null;
        const cached = propertyStore.getPropertyById(id, kind || void 0);
        if (cached) {
          fetchedProperty.value = cached;
          if (kind === "hotel" || "hotel" in cached) {
            void propertyStore.fetchHotelRooms(apiBase);
          }
          return true;
        }
        if (kind && kind !== "property") {
          if (kind === "hotel") await propertyStore.fetchHotels(apiBase, { includeRooms: true });
          else if (kind === "festive") await propertyStore.fetchFestives(apiBase);
          else if (kind === "funeraire") await propertyStore.fetchFuneraires(apiBase);
          else if (kind === "bureau") await propertyStore.fetchBureaux(apiBase);
          else if (kind === "terrain") await propertyStore.fetchTerrains(apiBase);
          fetchedProperty.value = (_a = propertyStore.getPropertyById(id, kind)) != null ? _a : null;
          return true;
        }
        try {
          const data = await $fetch(joinApi(apiBase, `${ApiEndpoints.properties}/${id}`), { timeout: 12e3 });
          if (data && data.properties) {
            fetchedProperty.value = data.properties;
            return true;
          }
        } catch (e) {
          console.error("Failed to fetch property details:", e);
        }
        if (!fetchedProperty.value) {
          await Promise.all([
            propertyStore.fetchBureaux(apiBase),
            propertyStore.fetchFestives(apiBase),
            propertyStore.fetchFuneraires(apiBase),
            propertyStore.fetchTerrains(apiBase),
            propertyStore.fetchHotels(apiBase, { includeRooms: false }),
            propertyStore.fetchProperties(apiBase)
          ]);
          const fromStore = propertyStore.getPropertyById(id);
          if (fromStore) fetchedProperty.value = fromStore;
        }
        return true;
      },
      {
        lazy: true,
        server: false,
        watch: [propertyId, listingKind]
      }
    );
    const hotelStarting = computed(() => {
      const current = property.value;
      if (!(current == null ? void 0 : current.isHotel)) return null;
      return lowestHotelRoomOffer(
        collectHotelRoomsForOffer(
          (current.hotelChambres || []).map((c) => ({ chambre: c })),
          propertyStore.hotelRooms,
          Number(current.id)
        )
      );
    });
    const property = computed(() => {
      const raw = rawProperty.value;
      if (!raw) return null;
      try {
        if ("bureau" in raw) return normalizeBureau(raw);
        if ("festive" in raw) return normalizeFestive(raw);
        if ("funeraire" in raw) return normalizeFuneraire(raw);
        if ("terrain" in raw) return normalizeTerrain(raw);
        if ("hotel" in raw) return normalizeHotel(raw);
        if ("property" in raw) return normalizeStandardProperty(raw);
        return null;
      } catch (error) {
        console.error("Failed to normalize property:", error);
        return null;
      }
    });
    const listingViewSent = ref(false);
    watch(property, (item) => {
      if (!item || listingViewSent.value) return;
      listingViewSent.value = true;
      trackListingView({
        id: item.id,
        title: item.title,
        currency: item.currencyCode,
        location: item.city || item.location,
        category: item.type,
        transactionType: item.transactionType
      });
    });
    const heroBadge = computed(() => {
      const p = property.value;
      if (!p) return "";
      if (p.isHotel) return "H\xE9bergement";
      if (p.isTerrain) return "Terrain";
      if (p.isBureau) return "Bureau";
      if (p.isFestive) return "Salle de f\xEAte";
      if (p.isFuneraire) return "Espace fun\xE9raire";
      return p.type || p.status || "";
    });
    const heroPriceHint = computed(() => {
      const p = property.value;
      if (!p) return "";
      if (p.isHotel && hotelStarting.value) return `\xC0 partir de ${hotelStarting.value.formatted} / nuit`;
      if (p.hideListingPrice) return "";
      if (isPropertyTaken.value) {
        return p.transactionType === "location" || p.transactionType === "louer" ? "D\xE9j\xE0 pris" : "Vendu";
      }
      const price = String(p.price || "").trim();
      if (!price || price === "\u2014") return "";
      return `${price}${p.frequency || ""}`;
    });
    const showLightbox = (index2) => {
      var _a;
      openPhotoLightbox(((_a = property.value) == null ? void 0 : _a.images) || [], index2);
    };
    const goBack = () => {
      router.push("/properties");
    };
    const isFavorite = ref(false);
    const toggleFavorite = () => isFavorite.value = !isFavorite.value;
    const shareProperty = async () => {
      var _a, _b, _c, _d, _e;
      const title = ((_a = property.value) == null ? void 0 : _a.title) || "";
      const address = ((_b = property.value) == null ? void 0 : _b.fullAddress) || ((_c = property.value) == null ? void 0 : _c.location) || "";
      const price = ((_d = property.value) == null ? void 0 : _d.hideListingPrice) ? "" : ((_e = property.value) == null ? void 0 : _e.price) || "";
      const url = openPropertyUrl(propertyId.value, listingKind.value || "property");
      const shareText = shareMessage([title, address, price], url);
      if ((void 0).share) {
        try {
          await (void 0).share({
            title,
            text: shareText
          });
        } catch (err) {
          console.log("Share canceled");
        }
      } else {
        (void 0).clipboard.writeText(shareText);
        alert("Lien et pr\xE9sentation copi\xE9s !");
      }
    };
    const isPropertyTaken = computed(() => {
      var _a;
      return ((_a = property.value) == null ? void 0 : _a.sold) === true;
    });
    const contactAgent = () => {
      var _a, _b;
      if (isPropertyTaken.value) {
        return;
      }
      if ((_a = property.value) == null ? void 0 : _a.isHotel) {
        return;
      }
      if (!authStore.isAuthenticated) {
        return navigateTo(`/login?reason=reservation&redirect=${route.fullPath}`);
      }
      if (!((_b = authStore.user) == null ? void 0 : _b.premium)) {
        toast.info("Abonnement requis", {
          description: "Un abonnement Premium est n\xE9cessaire pour effectuer une r\xE9servation."
        });
        return navigateTo("/compte/abonnement");
      }
      visitChambreId.value = null;
      visitChambreTitleStr.value = "";
      isVisitModalOpen.value = true;
    };
    const isVisitModalOpen = ref(false);
    const visitChambreId = ref(null);
    const visitChambreTitleStr = ref("");
    function onVisitModalClose() {
      isVisitModalOpen.value = false;
      visitChambreId.value = null;
      visitChambreTitleStr.value = "";
    }
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e;
      const _component_MapPin = resolveComponent("MapPin");
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background" }, _attrs))} data-v-b8e38dc6>`);
      if (!unref(property) && unref(isLoading)) {
        _push(`<div data-v-b8e38dc6>`);
        _push(ssrRenderComponent(DetailShimmer, { type: "property" }, null, _parent));
        _push(`</div>`);
      } else if (unref(property)) {
        _push(`<div class="min-h-screen" data-v-b8e38dc6>`);
        _push(ssrRenderComponent(_sfc_main$2, {
          title: unref(property).title,
          images: unref(property).images || [],
          location: unref(property).fullAddress || unref(property).location,
          badge: unref(heroBadge),
          "price-hint": unref(heroPriceHint),
          "is-favorite": unref(isFavorite),
          onBack: goBack,
          onFavorite: toggleFavorite,
          onShare: shareProperty,
          onOpen: showLightbox
        }, null, _parent));
        _push(`<section class="relative z-30 py-10 sm:py-14" data-v-b8e38dc6><div class="container mx-auto px-4 sm:px-6 lg:px-8" data-v-b8e38dc6><div class="grid grid-cols-1 lg:grid-cols-3 gap-12" data-v-b8e38dc6><div class="lg:col-span-2 space-y-12" data-v-b8e38dc6><div class="grid grid-cols-2 md:grid-cols-4 gap-4" data-v-b8e38dc6>`);
        if (unref(property).isResidential) {
          _push(`<!--[--><div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(unref(BedDouble), { class: "h-6 w-6 text-primary group-hover:scale-110 transition-transform" }, null, _parent));
          _push(`<span class="text-2xl font-black" data-v-b8e38dc6>${ssrInterpolate(unref(property).beds)}</span><span class="text-xs text-muted-foreground uppercase tracking-wide" data-v-b8e38dc6>Chambres</span></div><div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(unref(Bath), { class: "h-6 w-6 text-primary group-hover:scale-110 transition-transform" }, null, _parent));
          _push(`<span class="text-2xl font-black" data-v-b8e38dc6>${ssrInterpolate(unref(property).baths)}</span><span class="text-xs text-muted-foreground uppercase tracking-wide" data-v-b8e38dc6>Salles de bain</span></div><div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(unref(ChefHat), { class: "h-6 w-6 text-primary group-hover:scale-110 transition-transform" }, null, _parent));
          _push(`<span class="text-2xl font-black" data-v-b8e38dc6>${ssrInterpolate(unref(property).kitchen)}</span><span class="text-xs text-muted-foreground uppercase tracking-wide" data-v-b8e38dc6>Cuisines</span></div><div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(unref(Maximize), { class: "h-6 w-6 text-primary group-hover:scale-110 transition-transform" }, null, _parent));
          _push(`<span class="text-xl font-black" data-v-b8e38dc6>${ssrInterpolate(unref(property).area)}</span><span class="text-xs text-muted-foreground uppercase tracking-wide" data-v-b8e38dc6>Surface</span></div>`);
          if (unref(property).guarantee) {
            _push(`<div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group" data-v-b8e38dc6>`);
            _push(ssrRenderComponent(unref(ShieldCheck), { class: "h-6 w-6 text-primary group-hover:scale-110 transition-transform" }, null, _parent));
            _push(`<span class="text-xl font-black" data-v-b8e38dc6>${ssrInterpolate(unref(property).guarantee)} mois</span><span class="text-xs text-muted-foreground uppercase tracking-wide" data-v-b8e38dc6>Garantie</span></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<!--]-->`);
        } else if (unref(property).isBureau) {
          _push(`<!--[--><div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(unref(Briefcase), { class: "h-6 w-6 text-primary group-hover:scale-110 transition-transform" }, null, _parent));
          _push(`<span class="text-xl font-black" data-v-b8e38dc6>${ssrInterpolate(unref(property).numberPiece)}</span><span class="text-xs text-muted-foreground uppercase tracking-wide" data-v-b8e38dc6>Pi\xE8ces</span></div><div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(unref(Users), { class: "h-6 w-6 text-primary group-hover:scale-110 transition-transform" }, null, _parent));
          _push(`<span class="text-xl font-black" data-v-b8e38dc6>${ssrInterpolate(unref(property).roomMeet)}</span><span class="text-xs text-muted-foreground uppercase tracking-wide" data-v-b8e38dc6>R\xE9unions</span></div><div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group" data-v-b8e38dc6>`);
          ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(property).isEquipped ? unref(CheckCircle2) : _ctx.XCircle), {
            class: ["h-6 w-6 group-hover:scale-110 transition-transform", unref(property).isEquipped ? "text-green-500" : "text-muted-foreground"]
          }, null), _parent);
          _push(`<span class="text-xl font-black" data-v-b8e38dc6>${ssrInterpolate(unref(property).isEquipped ? "Oui" : "Non")}</span><span class="text-xs text-muted-foreground uppercase tracking-wide" data-v-b8e38dc6>Meubl\xE9</span></div><div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(unref(Maximize), { class: "h-6 w-6 text-primary group-hover:scale-110 transition-transform" }, null, _parent));
          _push(`<span class="text-lg font-black" data-v-b8e38dc6>${ssrInterpolate(unref(property).area || "-")}</span><span class="text-xs text-muted-foreground uppercase tracking-wide" data-v-b8e38dc6>Surface</span></div><!--]-->`);
        } else if (unref(property).isHotel) {
          _push(`<div class="col-span-4 flex flex-col items-center justify-center gap-2 rounded-2xl bg-muted/20 p-6 text-center sm:flex-row sm:text-left" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(unref(Hotel), { class: "h-8 w-8 shrink-0 text-primary" }, null, _parent));
          _push(`<div data-v-b8e38dc6><p class="font-semibold text-foreground" data-v-b8e38dc6>Tarifs par chambre</p><p class="text-sm text-muted-foreground" data-v-b8e38dc6>${ssrInterpolate(((_a = unref(property).hotelChambres) == null ? void 0 : _a.length) ? `${unref(property).hotelChambres.length} offre(s) ci-dessous.` : "Les chambres disponibles apparaissent sous la description.")}</p></div>`);
          if ((_b = unref(property).hotelChambres) == null ? void 0 : _b.length) {
            _push(`<a href="#chambres-hotel" class="ml-auto shrink-0 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground hover:opacity-90" data-v-b8e38dc6> Voir les chambres </a>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else if (unref(property).isEvent || unref(property).isFuneraire || unref(property).isFestive) {
          _push(`<!--[--><div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(unref(Users), { class: "h-6 w-6 text-primary group-hover:scale-110 transition-transform" }, null, _parent));
          _push(`<span class="text-2xl font-black" data-v-b8e38dc6>${ssrInterpolate(unref(property).capacity)}</span><span class="text-xs text-muted-foreground uppercase tracking-wide" data-v-b8e38dc6>Capacit\xE9</span></div><div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(unref(Maximize), { class: "h-6 w-6 text-primary group-hover:scale-110 transition-transform" }, null, _parent));
          _push(`<span class="text-xl font-black" data-v-b8e38dc6>${ssrInterpolate(unref(property).area || "-")}</span><span class="text-xs text-muted-foreground uppercase tracking-wide" data-v-b8e38dc6>Surface</span></div><!--]-->`);
        } else if (unref(property).isTerrain) {
          _push(`<div class="bg-card p-4 rounded-2xl border border-border/50 shadow-sm flex flex-col items-center justify-center text-center gap-2 hover:border-primary/50 transition-colors group" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(unref(Maximize), { class: "h-6 w-6 text-primary group-hover:scale-110 transition-transform" }, null, _parent));
          _push(`<span class="text-2xl font-black" data-v-b8e38dc6>${ssrInterpolate(unref(property).area)}</span><span class="text-xs text-muted-foreground uppercase tracking-wide" data-v-b8e38dc6>Surface Totale</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (unref(property).streetAddress || unref(property).quartier || unref(property).commune || unref(property).city || unref(property).country) {
          _push(`<div class="bg-card rounded-3xl p-8 border border-border/50 shadow-sm" data-v-b8e38dc6><h2 class="text-2xl font-bold mb-6 flex items-center gap-2" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(_component_MapPin, { class: "h-6 w-6 text-primary" }, null, _parent));
          _push(` Adresse </h2><dl class="grid gap-4 sm:grid-cols-2" data-v-b8e38dc6>`);
          if (unref(property).streetAddress) {
            _push(`<div data-v-b8e38dc6><dt class="text-xs font-semibold uppercase tracking-wide text-muted-foreground" data-v-b8e38dc6>Adresse</dt><dd class="mt-1 text-base font-semibold text-foreground" data-v-b8e38dc6>${ssrInterpolate(unref(property).streetAddress)}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(property).quartier) {
            _push(`<div data-v-b8e38dc6><dt class="text-xs font-semibold uppercase tracking-wide text-muted-foreground" data-v-b8e38dc6>Quartier</dt><dd class="mt-1 text-base font-semibold text-foreground" data-v-b8e38dc6>${ssrInterpolate(unref(property).quartier)}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(property).commune) {
            _push(`<div data-v-b8e38dc6><dt class="text-xs font-semibold uppercase tracking-wide text-muted-foreground" data-v-b8e38dc6>Commune</dt><dd class="mt-1 text-base font-semibold text-foreground" data-v-b8e38dc6>${ssrInterpolate(unref(property).commune)}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(property).city) {
            _push(`<div data-v-b8e38dc6><dt class="text-xs font-semibold uppercase tracking-wide text-muted-foreground" data-v-b8e38dc6>Ville</dt><dd class="mt-1 text-base font-semibold text-foreground" data-v-b8e38dc6>${ssrInterpolate(unref(property).city)}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(property).country) {
            _push(`<div data-v-b8e38dc6><dt class="text-xs font-semibold uppercase tracking-wide text-muted-foreground" data-v-b8e38dc6>Pays</dt><dd class="mt-1 text-base font-semibold text-foreground" data-v-b8e38dc6>${ssrInterpolate(unref(property).country)}</dd></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</dl></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="bg-card rounded-3xl p-8 border border-border/50 shadow-sm" data-v-b8e38dc6><h2 class="text-2xl font-bold mb-6 flex items-center gap-2" data-v-b8e38dc6>`);
        _push(ssrRenderComponent(unref(FileText), { class: "h-6 w-6 text-primary" }, null, _parent));
        _push(` Description </h2><div class="prose dark:prose-invert max-w-none text-muted-foreground leading-relaxed whitespace-pre-line" data-v-b8e38dc6>${ssrInterpolate(unref(property).description)}</div></div>`);
        if (unref(property).isHotel && ((_c = unref(property).hotelChambres) == null ? void 0 : _c.length)) {
          _push(`<div id="chambres-hotel" class="scroll-mt-24 space-y-6" data-v-b8e38dc6><h2 class="flex items-center gap-2 text-2xl font-bold" data-v-b8e38dc6>`);
          _push(ssrRenderComponent(unref(Hotel), { class: "h-7 w-7 text-primary" }, null, _parent));
          _push(` Chambres &amp; tarifs </h2><div class="grid items-stretch gap-6 sm:grid-cols-2" data-v-b8e38dc6><!--[-->`);
          ssrRenderList(unref(property).hotelChambres, (ch) => {
            _push(ssrRenderComponent(_component_NuxtLink, {
              key: ch.id,
              to: `/properties/${unref(route).params.id}/chambres/${unref(encodeId)(ch.id)}`,
              class: "group flex h-full flex-col overflow-hidden rounded-3xl border border-border/50 bg-card text-left shadow-sm transition hover:ring-2 hover:ring-primary/35 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`<div class="h-52 w-full shrink-0 overflow-hidden bg-muted" data-v-b8e38dc6${_scopeId}>`);
                  if (ch.image) {
                    _push2(`<img${ssrRenderAttr("src", ch.image)} alt="" class="h-full w-full object-cover" data-v-b8e38dc6${_scopeId}>`);
                  } else {
                    _push2(`<div class="flex h-full w-full items-center justify-center text-muted-foreground/40" data-v-b8e38dc6${_scopeId}>`);
                    _push2(ssrRenderComponent(unref(BedDouble), { class: "h-12 w-12" }, null, _parent2, _scopeId));
                    _push2(`</div>`);
                  }
                  _push2(`</div><div class="flex min-h-[11.5rem] flex-1 flex-col gap-2 p-5" data-v-b8e38dc6${_scopeId}><h3 class="line-clamp-1 text-lg font-bold group-hover:text-primary" data-v-b8e38dc6${_scopeId}>${ssrInterpolate(ch.title)}</h3><p class="line-clamp-3 min-h-[3.75rem] text-sm text-muted-foreground" data-v-b8e38dc6${_scopeId}>${ssrInterpolate(ch.description)}</p><p class="text-xs font-medium text-primary" data-v-b8e38dc6${_scopeId}>Voir le d\xE9tail \u2192</p><div class="mt-auto flex flex-wrap items-end justify-between gap-2 border-t border-border/50 pt-4" data-v-b8e38dc6${_scopeId}><div data-v-b8e38dc6${_scopeId}><span class="text-xs text-muted-foreground" data-v-b8e38dc6${_scopeId}>\xC0 partir de</span><p class="text-2xl font-black text-primary" data-v-b8e38dc6${_scopeId}>`);
                  if (unref(resolveHotelRoomPrice)(ch) > 0) {
                    _push2(`<!--[-->${ssrInterpolate(unref(formatCurrency)(unref(resolveHotelRoomPrice)(ch), ch.currencyLabel))} <span class="text-sm font-semibold text-muted-foreground" data-v-b8e38dc6${_scopeId}> / nuit</span><!--]-->`);
                  } else {
                    _push2(`<!--[-->\u2014<!--]-->`);
                  }
                  _push2(`</p></div>`);
                  if (ch.priceHeure) {
                    _push2(`<span class="max-w-[50%] text-right text-xs text-muted-foreground" data-v-b8e38dc6${_scopeId}>${ssrInterpolate(ch.priceHeure)}</span>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</div></div>`);
                } else {
                  return [
                    createVNode("div", { class: "h-52 w-full shrink-0 overflow-hidden bg-muted" }, [
                      ch.image ? (openBlock(), createBlock("img", {
                        key: 0,
                        src: ch.image,
                        alt: "",
                        class: "h-full w-full object-cover"
                      }, null, 8, ["src"])) : (openBlock(), createBlock("div", {
                        key: 1,
                        class: "flex h-full w-full items-center justify-center text-muted-foreground/40"
                      }, [
                        createVNode(unref(BedDouble), { class: "h-12 w-12" })
                      ]))
                    ]),
                    createVNode("div", { class: "flex min-h-[11.5rem] flex-1 flex-col gap-2 p-5" }, [
                      createVNode("h3", { class: "line-clamp-1 text-lg font-bold group-hover:text-primary" }, toDisplayString(ch.title), 1),
                      createVNode("p", { class: "line-clamp-3 min-h-[3.75rem] text-sm text-muted-foreground" }, toDisplayString(ch.description), 1),
                      createVNode("p", { class: "text-xs font-medium text-primary" }, "Voir le d\xE9tail \u2192"),
                      createVNode("div", { class: "mt-auto flex flex-wrap items-end justify-between gap-2 border-t border-border/50 pt-4" }, [
                        createVNode("div", null, [
                          createVNode("span", { class: "text-xs text-muted-foreground" }, "\xC0 partir de"),
                          createVNode("p", { class: "text-2xl font-black text-primary" }, [
                            unref(resolveHotelRoomPrice)(ch) > 0 ? (openBlock(), createBlock(Fragment, { key: 0 }, [
                              createTextVNode(toDisplayString(unref(formatCurrency)(unref(resolveHotelRoomPrice)(ch), ch.currencyLabel)) + " ", 1),
                              createVNode("span", { class: "text-sm font-semibold text-muted-foreground" }, " / nuit")
                            ], 64)) : (openBlock(), createBlock(Fragment, { key: 1 }, [
                              createTextVNode("\u2014")
                            ], 64))
                          ])
                        ]),
                        ch.priceHeure ? (openBlock(), createBlock("span", {
                          key: 0,
                          class: "max-w-[50%] text-right text-xs text-muted-foreground"
                        }, toDisplayString(ch.priceHeure), 1)) : createCommentVNode("", true)
                      ])
                    ])
                  ];
                }
              }),
              _: 2
            }, _parent));
          });
          _push(`<!--]--></div></div>`);
        } else if (unref(property).isHotel) {
          _push(`<div class="rounded-2xl border border-dashed border-border p-8 text-center text-muted-foreground" data-v-b8e38dc6> Aucune chambre publi\xE9e pour cet \xE9tablissement pour le moment. </div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(property).features && unref(property).features.length > 0) {
          _push(`<div data-v-b8e38dc6><h2 class="text-2xl font-bold mb-6" data-v-b8e38dc6>Caract\xE9ristiques</h2><div class="grid grid-cols-2 md:grid-cols-3 gap-4" data-v-b8e38dc6><!--[-->`);
          ssrRenderList(unref(property).features, (feature) => {
            _push(`<div class="flex items-center gap-3 p-4 bg-muted/30 rounded-xl border border-border/50" data-v-b8e38dc6>`);
            _push(ssrRenderComponent(unref(CheckCircle2), { class: "h-5 w-5 text-primary flex-shrink-0" }, null, _parent));
            _push(`<span class="font-medium" data-v-b8e38dc6>${ssrInterpolate(feature)}</span></div>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        if (!unref(property).isHotel && (unref(property).electricity > 0 || unref(property).water > 0)) {
          _push(`<div class="grid grid-cols-1 gap-6 md:grid-cols-2" data-v-b8e38dc6>`);
          if (unref(property).electricity > 0) {
            _push(`<div class="bg-card rounded-3xl p-6 border border-border/50 shadow-sm flex items-center gap-4" data-v-b8e38dc6><div class="w-14 h-14 rounded-full bg-yellow-500/10 flex items-center justify-center" data-v-b8e38dc6>`);
            _push(ssrRenderComponent(unref(Zap), { class: "h-7 w-7 text-yellow-600" }, null, _parent));
            _push(`</div><div data-v-b8e38dc6><p class="text-sm text-muted-foreground font-medium uppercase tracking-wide" data-v-b8e38dc6>\xC9LECTRICIT\xC9 (${ssrInterpolate(unref(property).electricity)}%)</p><p class="${ssrRenderClass([unref(property).electricityColor, "text-lg font-bold"])}" data-v-b8e38dc6>${ssrInterpolate(unref(property).electricityInfo)}</p></div></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(property).water > 0) {
            _push(`<div class="bg-card rounded-3xl p-6 border border-border/50 shadow-sm flex items-center gap-4" data-v-b8e38dc6><div class="w-14 h-14 rounded-full bg-blue-500/10 flex items-center justify-center" data-v-b8e38dc6>`);
            _push(ssrRenderComponent(unref(Droplets), { class: "h-7 w-7 text-blue-600" }, null, _parent));
            _push(`</div><div data-v-b8e38dc6><p class="text-sm text-muted-foreground font-medium uppercase tracking-wide" data-v-b8e38dc6>EAU (${ssrInterpolate(unref(property).water)}%)</p><p class="${ssrRenderClass([unref(property).waterColor, "text-lg font-bold"])}" data-v-b8e38dc6>${ssrInterpolate(unref(property).waterInfo)}</p></div></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="space-y-6" data-v-b8e38dc6><div class="sticky top-32 space-y-6" data-v-b8e38dc6><div class="bg-card rounded-3xl p-6 border border-border/50 shadow-lg" data-v-b8e38dc6><div class="text-center mb-6" data-v-b8e38dc6><div class="w-24 h-24 mx-auto rounded-full p-1 border-2 border-primary mb-3 relative cursor-pointer hover:scale-105 transition-transform group/profile" data-v-b8e38dc6><img${ssrRenderAttr("src", unref(property).agent.profileImage || unref(property).agent.avatar)} class="w-full h-full rounded-full object-cover" data-v-b8e38dc6><div class="absolute inset-0 rounded-full bg-black/10 opacity-0 group-hover/profile:opacity-100 transition-opacity flex items-center justify-center" data-v-b8e38dc6>`);
        _push(ssrRenderComponent(unref(Maximize), { class: "h-6 w-6 text-white drop-shadow-md" }, null, _parent));
        _push(`</div><div class="absolute bottom-1 right-1 bg-green-500 rounded-full p-1 border-2 border-card text-white" data-v-b8e38dc6>`);
        _push(ssrRenderComponent(unref(CheckCircle2), { class: "h-3 w-3" }, null, _parent));
        _push(`</div></div><h3 class="text-xl font-bold mb-1" data-v-b8e38dc6>${ssrInterpolate(unref(property).agent.name)}</h3></div><div class="space-y-4" data-v-b8e38dc6>`);
        if (unref(property).isHotel) {
          _push(`<p class="rounded-xl border border-dashed border-border bg-muted/40 px-4 py-3 text-center text-sm text-muted-foreground" data-v-b8e38dc6> Les r\xE9servations se font <span class="font-semibold text-foreground" data-v-b8e38dc6>par chambre</span> \u2014 ouvrez une chambre ci-dessous puis r\xE9servez. </p>`);
        } else {
          _push(ssrRenderComponent(unref(_sfc_main$3), {
            disabled: unref(isPropertyTaken),
            title: unref(isPropertyTaken) ? "Ce bien n\u2019est plus disponible" : void 0,
            onClick: contactAgent,
            class: "w-full rounded-xl h-14 font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow disabled:opacity-50 disabled:pointer-events-none disabled:shadow-none"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(Calendar), { class: "mr-2 h-5 w-5" }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(isPropertyTaken) ? "Indisponible" : "Programmer une visite")}`);
              } else {
                return [
                  createVNode(unref(Calendar), { class: "mr-2 h-5 w-5" }),
                  createTextVNode(" " + toDisplayString(unref(isPropertyTaken) ? "Indisponible" : "Programmer une visite"), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        }
        _push(`</div><div class="mt-8 pt-6 border-t border-border/50" data-v-b8e38dc6><div class="flex items-center justify-between text-sm text-muted-foreground" data-v-b8e38dc6><div class="flex items-center gap-2" data-v-b8e38dc6>`);
        _push(ssrRenderComponent(unref(Calendar), { class: "h-4 w-4" }, null, _parent));
        _push(`<span data-v-b8e38dc6>Publi\xE9 le</span></div><span class="font-medium text-foreground" data-v-b8e38dc6>${ssrInterpolate(unref(property).createdAt)}</span></div></div></div></div></div></div></div></section></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_sfc_main$1, {
        isOpen: unref(isVisitModalOpen),
        propertyId: unref(propertyId),
        "chambre-id": unref(visitChambreId),
        "property-title": unref(visitChambreId) != null ? unref(visitChambreTitleStr) : ((_d = unref(property)) == null ? void 0 : _d.title) || "",
        "property-type": ((_e = unref(property)) == null ? void 0 : _e.type) || "",
        onClose: onVisitModalClose
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/properties/[id]/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const index = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-b8e38dc6"]]);

export { index as default };
//# sourceMappingURL=index-D1WhJa4L.mjs.map
