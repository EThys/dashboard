import { _ as __nuxt_component_0 } from './nuxt-link-kZaXe760.mjs';
import { defineComponent, computed, ref, mergeProps, unref, withCtx, createTextVNode, createVNode, reactive, watch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';
import { Calendar, Clock, Users, CheckCircle2, Info, MapPin, ArrowLeft, X } from 'lucide-vue-next';
import { _ as _sfc_main$3 } from './Button-B_RLy27J.mjs';
import { defineStore } from 'pinia';
import { x as useRoute, a as useRouter, w as useAuthStore, j as joinApi, A as ApiEndpoints, c as useRuntimeConfig, n as navigateTo } from './server.mjs';
import { u as useReservationStore } from './reservations-7sjTCzdS.mjs';
import { d as decodeId } from './urlObfuscator-B34PnJ0V.mjs';
import { t as toast } from './index-DJGQOf1Z.mjs';
import { a as openPropertyUrl, s as shareMessage } from './openListingLink-UP60yfaJ.mjs';
import { o as openPhotoLightbox } from './usePhotoLightbox-7CB3ojQl.mjs';
import { D as DetailShimmer } from './DetailShimmer-CLyifArY.mjs';
import { _ as _sfc_main$2 } from './ListingDetailHero-at7N63Bc.mjs';
import { _ as _sfc_main$4 } from './StayBookingWizard-BEU90FHn.mjs';
import { _ as _sfc_main$6 } from './StayDayPicker-Dqkdw8F3.mjs';
import { _ as _sfc_main$5 } from './Label-Dli5dl6O.mjs';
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
import 'vue-router';
import '@tanstack/vue-query';
import './partyExtract-C97-iyVh.mjs';
import './apiListResponse-BRFNgDZl.mjs';
import './CompactTimeSelect-UfFi9Yw-.mjs';

const useVacanceStore = defineStore("vacances", {
  state: () => ({
    vacances: [],
    loading: false,
    error: null
  }),
  getters: {
    getVacanceById: (state) => (id) => {
      return state.vacances.find((v) => v.vacance.id === id);
    }
  },
  actions: {
    async fetchVacanceById(id, apiBase) {
      this.loading = true;
      this.error = null;
      try {
        const response = await $fetch(
          joinApi(apiBase, `${ApiEndpoints.propertyVacances}/${id}`)
        );
        if (response && response.data && response.data.length > 0) {
          const detail = response.data[0];
          const existingIdx = this.vacances.findIndex((v) => v.vacance.id === detail.vacance.id);
          if (existingIdx !== -1) {
            this.vacances[existingIdx] = detail;
          } else {
            this.vacances.push(detail);
          }
          return detail;
        }
        return null;
      } catch (e) {
        console.error("Failed to fetch vacance detail", e);
        this.error = e.message || "Erreur lors du chargement du site";
        return null;
      } finally {
        this.loading = false;
      }
    }
  }
});
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ListingReservationModal",
  __ssrInlineRender: true,
  props: {
    isOpen: { type: Boolean },
    listingId: {},
    listingTitle: {},
    type: {}
  },
  emits: ["close", "success"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const authStore = useAuthStore();
    const resStore = useReservationStore();
    const isHotelRoom = computed(() => props.type === "chambre");
    const isLoading = ref(false);
    const simpleForm = reactive({
      startDate: "",
      endDate: "",
      message: ""
    });
    watch(
      () => props.isOpen,
      (open) => {
        if (!open) return;
        simpleForm.startDate = "";
        simpleForm.endDate = "";
        simpleForm.message = "";
      }
    );
    function shortTime(value) {
      const [h = "00", m = "00"] = String(value || "").split(":");
      return `${h.padStart(2, "0")}:${m.padStart(2, "0")}`;
    }
    async function ensureAuth() {
      var _a;
      if (!authStore.isAuthenticated || !authStore.user) {
        toast.error("Veuillez vous connecter pour r\xE9server.");
        return false;
      }
      if (!((_a = authStore.user) == null ? void 0 : _a.certified)) {
        toast.error("Certification requise", {
          description: "Vous devez certifier votre compte pour effectuer une r\xE9servation."
        });
        navigateTo("/compte/certification-requise");
        return false;
      }
      return true;
    }
    async function onHotelSubmit(payload) {
      if (!await ensureAuth()) return;
      isLoading.value = true;
      try {
        const scheduleNote = `Arriv\xE9e pr\xE9vue ${shortTime(payload.arrivalTime)} \xB7 D\xE9part pr\xE9vu ${shortTime(payload.departureTime)}`;
        const message = [payload.message.trim(), scheduleNote].filter(Boolean).join("\n\n");
        const res = await resStore.createReservation(props.type, props.listingId, {
          startDate: payload.startDate,
          endDate: payload.endDate,
          message,
          type: "STANDARD",
          reservationHeure: payload.arrivalTime
        });
        if (res.success) {
          toast.success("Demande de r\xE9servation envoy\xE9e !");
          emit("success");
          emit("close");
        } else {
          toast.error(res.message || "Impossible d\u2019envoyer la r\xE9servation.");
        }
      } catch {
        toast.error("Une erreur technique est survenue.");
      } finally {
        isLoading.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.isOpen) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4" }, _attrs))}><div class="absolute inset-0 bg-black/60 backdrop-blur-md"></div><div class="relative max-h-[94vh] w-full overflow-y-auto rounded-t-[1.75rem] bg-background shadow-2xl sm:max-w-3xl sm:rounded-[1.75rem]"><div class="sticky top-0 z-10 flex items-center justify-between border-b border-border/50 bg-background/95 px-5 py-4 backdrop-blur"><div><h2 class="text-lg font-black text-foreground">Finaliser la r\xE9servation</h2><p class="text-xs font-bold uppercase tracking-widest text-primary">${ssrInterpolate(__props.listingTitle)}</p></div><button type="button" class="rounded-xl p-2 text-muted-foreground hover:bg-muted">`);
        _push(ssrRenderComponent(unref(X), { class: "h-5 w-5" }, null, _parent));
        _push(`</button></div><div class="p-4 sm:p-6">`);
        if (unref(isHotelRoom)) {
          _push(ssrRenderComponent(_sfc_main$4, {
            submitting: unref(isLoading),
            onSubmit: onHotelSubmit
          }, null, _parent));
        } else {
          _push(`<form class="mx-auto max-w-xl space-y-5"><div class="space-y-2">`);
          _push(ssrRenderComponent(unref(_sfc_main$5), { class: "text-[10px] font-black uppercase tracking-widest text-muted-foreground" }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Date de d\xE9but`);
              } else {
                return [
                  createTextVNode("Date de d\xE9but")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_sfc_main$6, {
            modelValue: unref(simpleForm).startDate,
            "onUpdate:modelValue": ($event) => unref(simpleForm).startDate = $event
          }, null, _parent));
          _push(`</div><div class="space-y-2">`);
          _push(ssrRenderComponent(unref(_sfc_main$5), { class: "text-[10px] font-black uppercase tracking-widest text-muted-foreground" }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Date de fin`);
              } else {
                return [
                  createTextVNode("Date de fin")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(_sfc_main$6, {
            modelValue: unref(simpleForm).endDate,
            "onUpdate:modelValue": ($event) => unref(simpleForm).endDate = $event,
            "after-date": unref(simpleForm).startDate
          }, null, _parent));
          _push(`</div><div class="space-y-2">`);
          _push(ssrRenderComponent(unref(_sfc_main$5), { class: "text-[10px] font-black uppercase tracking-widest text-muted-foreground" }, {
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
          _push(`<textarea class="min-h-[100px] w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm" placeholder="Pr\xE9cisez votre demande\u2026">${ssrInterpolate(unref(simpleForm).message)}</textarea></div><div class="flex gap-3 pt-2">`);
          _push(ssrRenderComponent(unref(_sfc_main$3), {
            type: "button",
            variant: "ghost",
            class: "h-12 flex-1 rounded-xl font-bold",
            onClick: ($event) => _ctx.$emit("close")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Annuler `);
              } else {
                return [
                  createTextVNode(" Annuler ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(unref(_sfc_main$3), {
            type: "submit",
            class: "h-12 flex-[2] rounded-xl font-bold",
            disabled: unref(isLoading) || !unref(simpleForm).startDate || !unref(simpleForm).endDate
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Confirmer `);
              } else {
                return [
                  createTextVNode(" Confirmer ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div></form>`);
        }
        _push(`</div></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/modals/ListingReservationModal.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const router = useRouter();
    const config = useRuntimeConfig();
    const vacanceStore = useVacanceStore();
    const authStore = useAuthStore();
    useReservationStore();
    const vacanceId = computed(() => decodeId(route.params.id));
    const detail = ref(null);
    const { pending: isLoading } = useAsyncData(
      `vacance-${vacanceId.value}`,
      () => vacanceStore.fetchVacanceById(vacanceId.value, config.public.apiBase),
      {
        lazy: true,
        server: false,
        transform: (data) => {
          detail.value = data;
          return data;
        }
      }
    );
    const vacance = computed(() => {
      var _a;
      return (_a = detail.value) == null ? void 0 : _a.vacance;
    });
    const images = computed(() => {
      var _a;
      const imgs = ((_a = detail.value) == null ? void 0 : _a.image) || [];
      return imgs.length > 0 ? imgs.map((i) => i.path) : [];
    });
    const showLightbox = (index) => {
      openPhotoLightbox(images.value, index);
    };
    const heroPriceHint = computed(() => {
      const v = vacance.value;
      if (!(v == null ? void 0 : v.price)) return "";
      return `${v.price}$${v.priceCombo ? ` \xB7 ${v.priceCombo}` : ""}`;
    });
    const goBack = () => router.back();
    const isFavorite = ref(false);
    const toggleFavorite = () => isFavorite.value = !isFavorite.value;
    const shareVacance = async () => {
      var _a, _b, _c, _d, _e, _f;
      const title = ((_a = vacance.value) == null ? void 0 : _a.title) || "";
      const place = [(_b = vacance.value) == null ? void 0 : _b.address, (_c = vacance.value) == null ? void 0 : _c.cityValue, (_d = vacance.value) == null ? void 0 : _d.countryValue].filter(Boolean).join(", ");
      const price = ((_e = vacance.value) == null ? void 0 : _e.price) ? `${vacance.value.price} ${((_f = vacance.value) == null ? void 0 : _f.priceCombo) || ""}`.trim() : "";
      const url = openPropertyUrl(vacanceId.value, "vacance");
      const shareText = shareMessage([title, place, price], url);
      if ((void 0).share) {
        try {
          await (void 0).share({ title, text: shareText });
        } catch {
        }
      } else {
        (void 0).clipboard.writeText(shareText);
        toast.success("Lien copi\xE9 !");
      }
    };
    const isModalOpen = ref(false);
    const reserveVacance = () => {
      if (!authStore.isAuthenticated) {
        return navigateTo(`/login?reason=reservation&redirect=${route.fullPath}`);
      }
      isModalOpen.value = true;
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background" }, _attrs))} data-v-7b04974f>`);
      if (unref(isLoading) && !unref(vacance)) {
        _push(`<div data-v-7b04974f>`);
        _push(ssrRenderComponent(DetailShimmer, { type: "property" }, null, _parent));
        _push(`</div>`);
      } else if (unref(vacance)) {
        _push(`<div class="min-h-screen" data-v-7b04974f>`);
        _push(ssrRenderComponent(_sfc_main$2, {
          title: unref(vacance).title,
          images: unref(images),
          location: [unref(vacance).cityValue, unref(vacance).countryValue].filter(Boolean).join(", "),
          badge: "Vacances & tourisme",
          "price-hint": unref(heroPriceHint),
          "is-favorite": unref(isFavorite),
          onBack: goBack,
          onFavorite: toggleFavorite,
          onShare: shareVacance,
          onOpen: showLightbox
        }, null, _parent));
        _push(`<section class="relative z-30 py-10 sm:py-14" data-v-7b04974f><div class="container mx-auto px-4 md:px-8" data-v-7b04974f><div class="grid grid-cols-1 lg:grid-cols-3 gap-12" data-v-7b04974f><div class="lg:col-span-2 space-y-12" data-v-7b04974f><div class="grid grid-cols-2 lg:grid-cols-4 gap-4" data-v-7b04974f><div class="bg-card p-6 rounded-[2rem] border border-border/40 shadow-sm flex flex-col items-center gap-2 text-center group hover:border-primary/30 transition-all" data-v-7b04974f><div class="size-12 rounded-2xl bg-primary/5 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform" data-v-7b04974f>`);
        _push(ssrRenderComponent(unref(Calendar), { class: "h-6 w-6 text-primary" }, null, _parent));
        _push(`</div><span class="text-lg font-black leading-none" data-v-7b04974f>${ssrInterpolate(unref(vacance).dateVacance)}</span><span class="text-[9px] uppercase font-black text-muted-foreground tracking-[0.2em]" data-v-7b04974f>Date D\xE9part</span></div><div class="bg-card p-6 rounded-[2rem] border border-border/40 shadow-sm flex flex-col items-center gap-2 text-center group hover:border-primary/30 transition-all" data-v-7b04974f><div class="size-12 rounded-2xl bg-primary/5 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform" data-v-7b04974f>`);
        _push(ssrRenderComponent(unref(Clock), { class: "h-6 w-6 text-primary" }, null, _parent));
        _push(`</div><span class="text-lg font-black leading-none" data-v-7b04974f>${ssrInterpolate(unref(vacance).heureVacance)}</span><span class="text-[9px] uppercase font-black text-muted-foreground tracking-[0.2em]" data-v-7b04974f>Heure</span></div><div class="bg-card p-6 rounded-[2rem] border border-border/40 shadow-sm flex flex-col items-center gap-2 text-center group hover:border-primary/30 transition-all" data-v-7b04974f><div class="size-12 rounded-2xl bg-primary/5 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform" data-v-7b04974f>`);
        _push(ssrRenderComponent(unref(Users), { class: "h-6 w-6 text-primary" }, null, _parent));
        _push(`</div><span class="text-lg font-black leading-none" data-v-7b04974f>${ssrInterpolate(unref(vacance).capacity)}</span><span class="text-[9px] uppercase font-black text-muted-foreground tracking-[0.2em]" data-v-7b04974f>Places Max</span></div><div class="bg-card p-6 rounded-[2rem] border border-border/40 shadow-sm flex flex-col items-center gap-2 text-center group hover:border-primary/30 transition-all" data-v-7b04974f><div class="size-12 rounded-2xl bg-emerald-500/5 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform" data-v-7b04974f>`);
        _push(ssrRenderComponent(unref(CheckCircle2), { class: "h-6 w-6 text-emerald-500" }, null, _parent));
        _push(`</div><span class="text-lg font-black leading-none" data-v-7b04974f>${ssrInterpolate(unref(vacance).available ? "OUVERT" : "COMPLET")}</span><span class="text-[9px] uppercase font-black text-muted-foreground tracking-[0.2em]" data-v-7b04974f>Disponibilit\xE9</span></div></div><div class="bg-card rounded-[2.5rem] p-10 border border-border/40 shadow-sm relative overflow-hidden" data-v-7b04974f><div class="absolute top-0 left-0 w-2 h-full bg-primary/20" data-v-7b04974f></div><h2 class="text-3xl font-black mb-8 flex items-center gap-4" data-v-7b04974f><div class="size-10 rounded-xl bg-primary flex items-center justify-center" data-v-7b04974f>`);
        _push(ssrRenderComponent(unref(Info), { class: "h-6 w-6 text-white" }, null, _parent));
        _push(`</div> \xC0 propos du s\xE9jour </h2><p class="text-muted-foreground leading-relaxed whitespace-pre-line text-xl font-medium" data-v-7b04974f>${ssrInterpolate(unref(vacance).description)}</p>`);
        if (unref(vacance).note) {
          _push(`<div class="mt-10 p-6 bg-muted/30 rounded-3xl border border-dashed border-border/60 text-base italic text-muted-foreground flex gap-4 items-start" data-v-7b04974f><span class="font-black text-primary text-xl leading-none" data-v-7b04974f>\u201C</span><span data-v-7b04974f>Note de l&#39;agence : ${ssrInterpolate(unref(vacance).note)}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div><div class="space-y-6" data-v-7b04974f><div class="sticky top-32 bg-white rounded-2xl p-8 border border-slate-100 shadow-xl text-slate-800" data-v-7b04974f><div class="mb-8" data-v-7b04974f><h3 class="text-2xl font-black mb-3" data-v-7b04974f>R\xE9server votre place</h3><p class="text-slate-500 text-sm leading-relaxed" data-v-7b04974f>Places limit\xE9es. Une confirmation instantan\xE9e vous sera envoy\xE9e apr\xE8s v\xE9rification par nos \xE9quipes.</p></div><div class="space-y-6 mb-8" data-v-7b04974f><div class="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100" data-v-7b04974f>`);
        _push(ssrRenderComponent(unref(MapPin), { class: "h-6 w-6 text-primary shrink-0" }, null, _parent));
        _push(`<div data-v-7b04974f><p class="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-0.5" data-v-7b04974f>Point de d\xE9part</p><p class="font-bold text-sm" data-v-7b04974f>${ssrInterpolate(unref(vacance).address)}</p></div></div><div class="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100" data-v-7b04974f>`);
        _push(ssrRenderComponent(unref(Calendar), { class: "h-6 w-6 text-primary shrink-0" }, null, _parent));
        _push(`<div data-v-7b04974f><p class="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-0.5" data-v-7b04974f>Date limite</p><p class="font-bold text-sm" data-v-7b04974f>${ssrInterpolate(unref(vacance).dateVacance)}</p></div></div></div>`);
        _push(ssrRenderComponent(unref(_sfc_main$3), {
          onClick: reserveVacance,
          class: "w-full h-16 rounded-xl font-black text-xl bg-primary hover:bg-primary/90 text-white shadow-2xl shadow-primary/20 transition-all hover:-translate-y-1"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` R\xE9server Maintenant `);
            } else {
              return [
                createTextVNode(" R\xE9server Maintenant ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<p class="text-center text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-6" data-v-7b04974f> PAIEMENT S\xC9CURIS\xC9 PAR CASANAYO </p></div>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/agences",
          class: "flex items-center justify-center gap-2 text-sm font-black text-muted-foreground hover:text-primary transition-colors group py-4"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(unref(ArrowLeft), { class: "h-4 w-4 group-hover:-translate-x-1 transition-transform" }, null, _parent2, _scopeId));
              _push2(` VOIR TOUTES LES AGENCES `);
            } else {
              return [
                createVNode(unref(ArrowLeft), { class: "h-4 w-4 group-hover:-translate-x-1 transition-transform" }),
                createTextVNode(" VOIR TOUTES LES AGENCES ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></div></section></div>`);
      } else {
        _push(`<div class="min-h-screen flex items-center justify-center bg-muted/10" data-v-7b04974f><div class="max-w-md w-full p-12 bg-card rounded-[3rem] border border-border shadow-2xl text-center" data-v-7b04974f><div class="size-20 bg-muted rounded-3xl flex items-center justify-center mx-auto mb-6" data-v-7b04974f>`);
        _push(ssrRenderComponent(unref(Info), { class: "h-10 w-10 text-muted-foreground" }, null, _parent));
        _push(`</div><h2 class="text-3xl font-black mb-3" data-v-7b04974f>S\xE9jour introuvable</h2><p class="text-muted-foreground mb-8 text-lg font-medium" data-v-7b04974f>L&#39;offre que vous recherchez semble avoir expir\xE9 ou a \xE9t\xE9 retir\xE9e par l&#39;agence.</p>`);
        _push(ssrRenderComponent(unref(_sfc_main$3), {
          onClick: goBack,
          class: "w-full h-14 rounded-2xl font-black text-lg"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Retourner \xE0 l&#39;accueil`);
            } else {
              return [
                createTextVNode("Retourner \xE0 l'accueil")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      }
      _push(ssrRenderComponent(_sfc_main$1, {
        isOpen: unref(isModalOpen),
        listingId: unref(vacanceId),
        listingTitle: ((_a = unref(vacance)) == null ? void 0 : _a.title) || "",
        type: "vacance",
        onClose: ($event) => isModalOpen.value = false
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/vacances/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _id_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-7b04974f"]]);

export { _id_ as default };
//# sourceMappingURL=_id_-Bt8d0kQR.mjs.map
