import { _ as __nuxt_component_0 } from './nuxt-link-kZaXe760.mjs';
import { defineComponent, computed, ref, watch, mergeProps, unref, withCtx, createTextVNode, createSlots, createVNode, toDisplayString, reactive, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderClass } from 'vue/server-renderer';
import { ShieldCheck, Star, Maximize, CheckCircle2, Calendar, Clock, X, Check, CalendarDays, Wallet, MessageSquare, ArrowLeft, ArrowRight, Loader2 } from 'lucide-vue-next';
import { _ as _sfc_main$2 } from './Button-B_RLy27J.mjs';
import { o as openPhotoLightbox } from './usePhotoLightbox-7CB3ojQl.mjs';
import { x as useRoute, a as useRouter, g as useServiceStore, w as useAuthStore, j as joinApi, A as ApiEndpoints, i as getCurrencyLabel, k as formatCurrency, c as useRuntimeConfig, n as navigateTo } from './server.mjs';
import { d as decodeId } from './urlObfuscator-B34PnJ0V.mjs';
import { u as useSolicitationStore } from './solicitations-DEM9RaQ-.mjs';
import { D as DetailShimmer } from './DetailShimmer-CLyifArY.mjs';
import { _ as _sfc_main$3 } from './ListingDetailHero-at7N63Bc.mjs';
import { _ as _sfc_main$6 } from './Input-CIBjNfXj.mjs';
import { _ as _sfc_main$5 } from './Label-Dli5dl6O.mjs';
import { _ as _sfc_main$4 } from './StayDayPicker-Dqkdw8F3.mjs';
import { t as toast } from './index-DJGQOf1Z.mjs';
import { o as openServiceUrl, s as shareMessage } from './openListingLink-UP60yfaJ.mjs';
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
import './partyExtract-C97-iyVh.mjs';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ServiceSolicitationModal",
  __ssrInlineRender: true,
  props: {
    isOpen: { type: Boolean },
    serviceId: {},
    serviceTitle: {},
    minPrice: {},
    currencyCode: {},
    deviseId: {}
  },
  emits: ["close", "success"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const config = useRuntimeConfig();
    const authStore = useAuthStore();
    const isLoading = ref(false);
    const step = ref(1);
    const form = reactive({
      startDate: "",
      endDate: "",
      description: "",
      budget: props.minPrice || 0
    });
    watch(
      () => props.isOpen,
      (open) => {
        if (!open) return;
        step.value = 1;
        form.startDate = "";
        form.endDate = "";
        form.description = "";
        form.budget = props.minPrice || 0;
      }
    );
    watch(
      () => props.minPrice,
      (value) => {
        if (value != null && !form.budget) form.budget = value;
      }
    );
    const steps = [
      { id: 1, label: "D\xE9but", hint: "Date souhait\xE9e" },
      { id: 2, label: "Fin", hint: "Optionnel" },
      { id: 3, label: "D\xE9tails", hint: "Budget & message" }
    ];
    function formatDay(iso) {
      if (!iso) return "\u2014";
      return (/* @__PURE__ */ new Date(`${iso}T12:00:00`)).toLocaleDateString("fr-FR", {
        weekday: "short",
        day: "numeric",
        month: "short"
      });
    }
    const canNext = computed(() => {
      if (step.value === 1) return !!form.startDate;
      if (step.value === 2) return true;
      return Number(form.budget) > 0;
    });
    function goNext() {
      if (!canNext.value) return;
      if (step.value === 1 && !form.endDate) form.endDate = form.startDate;
      if (step.value < 3) step.value += 1;
    }
    function goBack() {
      if (step.value > 1) step.value -= 1;
    }
    async function handleSubmit() {
      var _a, _b;
      if (!authStore.isAuthenticated || !authStore.user) {
        toast.error("Veuillez vous connecter pour faire une demande.");
        return;
      }
      if (!((_a = authStore.user) == null ? void 0 : _a.certified)) {
        toast.error("Certification requise", {
          description: "Vous devez certifier votre compte pour effectuer des r\xE9servations."
        });
        return navigateTo("/compte/certification-requise");
      }
      if (!form.startDate) {
        toast.error("Choisissez une date de d\xE9but.");
        return;
      }
      isLoading.value = true;
      try {
        const uid = (_b = authStore.user.userId) != null ? _b : authStore.user.id;
        await $fetch(joinApi(config.public.apiBase, ApiEndpoints.sollicitation), {
          method: "POST",
          headers: authStore.token ? { Authorization: `Bearer ${authStore.token}` } : {},
          body: {
            userId: uid,
            prestationId: props.serviceId,
            deviseId: props.deviseId || 1,
            budget: Number(form.budget),
            description: form.description,
            startDate: form.startDate,
            endDate: form.endDate || form.startDate
          }
        });
        emit("success");
        emit("close");
        toast.success("Demande envoy\xE9e avec succ\xE8s !", {
          description: "Le prestataire vous r\xE9pondra dans votre espace client."
        });
      } catch (e) {
        console.error(e);
        toast.error("Une erreur est survenue lors de l\u2019envoi de votre demande.");
      } finally {
        isLoading.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.isOpen) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4" }, _attrs))}><div class="absolute inset-0 bg-black/60 backdrop-blur-md"></div><div class="relative max-h-[94vh] w-full overflow-y-auto rounded-t-[1.75rem] bg-background shadow-2xl sm:max-w-xl sm:rounded-[1.75rem]"><div class="sticky top-0 z-10 flex items-center justify-between border-b border-border/50 bg-background/95 px-5 py-4 backdrop-blur"><div><h2 class="text-lg font-black text-foreground">Demander une intervention</h2><p class="text-xs font-bold uppercase tracking-widest text-primary">${ssrInterpolate(__props.serviceTitle)}</p></div><button type="button" class="rounded-xl p-2 text-muted-foreground hover:bg-muted">`);
        _push(ssrRenderComponent(unref(X), { class: "h-5 w-5" }, null, _parent));
        _push(`</button></div><div class="space-y-5 px-5 py-5 sm:px-6"><ol class="grid grid-cols-3 gap-2"><!--[-->`);
        ssrRenderList(steps, (item) => {
          _push(`<li class="${ssrRenderClass([
            unref(step) === item.id ? "border-primary/40 bg-primary/10" : unref(step) > item.id ? "border-emerald-500/30 bg-emerald-500/10" : "border-border/60 bg-muted/20",
            "rounded-2xl border px-3 py-2.5 transition"
          ])}"><div class="flex items-center gap-2"><span class="${ssrRenderClass([
            unref(step) > item.id ? "bg-emerald-500 text-white" : unref(step) === item.id ? "bg-primary text-white" : "bg-muted text-muted-foreground",
            "grid size-6 place-items-center rounded-full text-[10px] font-black"
          ])}">`);
          if (unref(step) > item.id) {
            _push(ssrRenderComponent(unref(Check), { class: "h-3.5 w-3.5" }, null, _parent));
          } else {
            _push(`<!--[-->${ssrInterpolate(item.id)}<!--]-->`);
          }
          _push(`</span><div class="min-w-0"><p class="truncate text-xs font-bold">${ssrInterpolate(item.label)}</p><p class="truncate text-[10px] text-muted-foreground">${ssrInterpolate(item.hint)}</p></div></div></li>`);
        });
        _push(`<!--]--></ol>`);
        if (unref(step) === 1) {
          _push(`<div class="space-y-3"><div class="flex items-center gap-2 text-sm font-bold">`);
          _push(ssrRenderComponent(unref(CalendarDays), { class: "h-4 w-4 text-primary" }, null, _parent));
          _push(` Date de d\xE9but </div>`);
          _push(ssrRenderComponent(_sfc_main$4, {
            modelValue: unref(form).startDate,
            "onUpdate:modelValue": ($event) => unref(form).startDate = $event
          }, null, _parent));
          _push(`</div>`);
        } else if (unref(step) === 2) {
          _push(`<div class="space-y-3"><div class="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3 text-sm"><p class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">D\xE9but choisi</p><p class="mt-0.5 font-bold">${ssrInterpolate(formatDay(unref(form).startDate))}</p></div><div class="flex items-center gap-2 text-sm font-bold">`);
          _push(ssrRenderComponent(unref(CalendarDays), { class: "h-4 w-4 text-primary" }, null, _parent));
          _push(` Date de fin </div>`);
          _push(ssrRenderComponent(_sfc_main$4, {
            modelValue: unref(form).endDate,
            "onUpdate:modelValue": ($event) => unref(form).endDate = $event,
            "min-date": unref(form).startDate
          }, null, _parent));
          _push(`<button type="button" class="text-sm font-semibold text-primary hover:underline"> M\xEAme jour \u2014 passer </button></div>`);
        } else {
          _push(`<div class="space-y-5"><div class="grid gap-3 sm:grid-cols-2"><div class="rounded-2xl border border-border/60 bg-muted/25 p-4"><p class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">D\xE9but</p><p class="mt-1 font-black">${ssrInterpolate(formatDay(unref(form).startDate))}</p></div><div class="rounded-2xl border border-border/60 bg-muted/25 p-4"><p class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Fin</p><p class="mt-1 font-black">${ssrInterpolate(formatDay(unref(form).endDate || unref(form).startDate))}</p></div></div><div class="space-y-2">`);
          _push(ssrRenderComponent(unref(_sfc_main$5), { class: "flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground" }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(Wallet), { class: "h-3.5 w-3.5" }, null, _parent2, _scopeId));
                _push2(` Budget estim\xE9 (${ssrInterpolate(__props.currencyCode || "USD")}) `);
              } else {
                return [
                  createVNode(unref(Wallet), { class: "h-3.5 w-3.5" }),
                  createTextVNode(" Budget estim\xE9 (" + toDisplayString(__props.currencyCode || "USD") + ") ", 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(unref(_sfc_main$6), {
            modelValue: unref(form).budget,
            "onUpdate:modelValue": ($event) => unref(form).budget = $event,
            type: "number",
            step: "0.01",
            min: "0",
            class: "h-12 rounded-xl",
            required: ""
          }, null, _parent));
          _push(`</div><div class="space-y-2">`);
          _push(ssrRenderComponent(unref(_sfc_main$5), { class: "flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground" }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(MessageSquare), { class: "h-3.5 w-3.5" }, null, _parent2, _scopeId));
                _push2(` Description (optionnel) `);
              } else {
                return [
                  createVNode(unref(MessageSquare), { class: "h-3.5 w-3.5" }),
                  createTextVNode(" Description (optionnel) ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`<textarea class="min-h-[96px] w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm" placeholder="D\xE9tails sur votre besoin...">${ssrInterpolate(unref(form).description)}</textarea></div></div>`);
        }
        _push(`<div class="flex flex-col-reverse gap-3 border-t border-border/50 pt-4 sm:flex-row sm:justify-between">`);
        if (unref(step) > 1) {
          _push(ssrRenderComponent(unref(_sfc_main$2), {
            type: "button",
            variant: "ghost",
            class: "h-12 rounded-xl font-bold",
            onClick: goBack
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(ArrowLeft), { class: "mr-2 h-4 w-4" }, null, _parent2, _scopeId));
                _push2(` Retour `);
              } else {
                return [
                  createVNode(unref(ArrowLeft), { class: "mr-2 h-4 w-4" }),
                  createTextVNode(" Retour ")
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<div></div>`);
        }
        if (unref(step) < 3) {
          _push(ssrRenderComponent(unref(_sfc_main$2), {
            type: "button",
            class: "h-12 rounded-xl px-8 font-bold",
            disabled: !unref(canNext),
            onClick: goNext
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Continuer `);
                _push2(ssrRenderComponent(unref(ArrowRight), { class: "ml-2 h-4 w-4" }, null, _parent2, _scopeId));
              } else {
                return [
                  createTextVNode(" Continuer "),
                  createVNode(unref(ArrowRight), { class: "ml-2 h-4 w-4" })
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(ssrRenderComponent(unref(_sfc_main$2), {
            type: "button",
            class: "h-12 rounded-xl px-8 font-bold",
            disabled: unref(isLoading) || !unref(form).startDate || Number(unref(form).budget) <= 0,
            onClick: handleSubmit
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                if (unref(isLoading)) {
                  _push2(ssrRenderComponent(unref(Loader2), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent2, _scopeId));
                } else {
                  _push2(`<!---->`);
                }
                _push2(` Envoyer la demande `);
              } else {
                return [
                  unref(isLoading) ? (openBlock(), createBlock(unref(Loader2), {
                    key: 0,
                    class: "mr-2 h-4 w-4 animate-spin"
                  })) : createCommentVNode("", true),
                  createTextVNode(" Envoyer la demande ")
                ];
              }
            }),
            _: 1
          }, _parent));
        }
        _push(`</div></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/modals/ServiceSolicitationModal.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const router = useRouter();
    const config = useRuntimeConfig();
    const serviceId = computed(() => decodeId(route.params.id));
    const serviceStore = useServiceStore();
    const authStore = useAuthStore();
    const solicitationStore = useSolicitationStore();
    const fetchedService = ref(null);
    const storeService = computed(() => fetchedService.value || serviceStore.getServiceById(serviceId.value));
    const getCurrencyCode = (deviseId) => {
      return deviseId === 1 ? "CDF" : "USD";
    };
    const { pending: isLoading } = useAsyncData(
      `service-${serviceId.value}`,
      async () => {
        try {
          const data = await $fetch(
            joinApi(config.public.apiBase, `${ApiEndpoints.publicPrestations}/${serviceId.value}`)
          );
          if (data && data.prestations) {
            fetchedService.value = data;
            return true;
          }
        } catch (e) {
          console.warn("Direct service fetch failed, falling back to collection");
        }
        if (serviceStore.services.length === 0) {
          await serviceStore.fetchServices(config.public.apiBase);
        }
        return true;
      },
      {
        lazy: true,
        server: false
      }
    );
    const service = computed(() => {
      const raw = storeService.value;
      if (!raw) return null;
      const p = raw.prestation;
      const images = raw.image || [];
      const currencyCode = getCurrencyCode(p.deviseId);
      return {
        id: p.id,
        title: p.title,
        description: p.description,
        location: [p.communeValue, p.cityValue].filter(Boolean).join(", "),
        fullAddress: [p.address, p.quartierValue, p.communeValue, p.cityValue].filter(Boolean).join(", "),
        price: formatCurrency(p.minPrice, currencyCode),
        minPrice: p.minPrice,
        maxPrice: p.maxPrice,
        currencyCode,
        currencyLabel: getCurrencyLabel(currencyCode),
        deviseId: p.deviseId,
        experience: p.experience,
        availabilityDays: p.plageJourPrestation,
        availabilityHours: p.plageHeurePrestation,
        provider: {
          name: raw.postBy.replace("@@", "@"),
          image: p.profile || "/avatar-placeholder.png",
          isVerified: true
        },
        images: images.map((img) => img.path)
      };
    });
    const showImg = (index) => {
      var _a, _b;
      if ((_b = (_a = service.value) == null ? void 0 : _a.images) == null ? void 0 : _b.length) openPhotoLightbox(service.value.images, index);
    };
    const goBack = () => router.back();
    const isFavorite = ref(false);
    const toggleFavorite = () => {
      isFavorite.value = !isFavorite.value;
    };
    const shareService = async () => {
      var _a, _b, _c, _d;
      const title = ((_a = service.value) == null ? void 0 : _a.title) || "";
      const address = ((_b = service.value) == null ? void 0 : _b.fullAddress) || ((_c = service.value) == null ? void 0 : _c.location) || "";
      const price = ((_d = service.value) == null ? void 0 : _d.price) || "";
      const url = openServiceUrl(serviceId.value);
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
    const reviews = ref([]);
    const reviewsLoading = ref(true);
    function reviewPrestationId(raw) {
      var _a, _b;
      const direct = Number(raw == null ? void 0 : raw.prestationId);
      if (Number.isFinite(direct) && direct > 0) return direct;
      const sol = raw == null ? void 0 : raw.sollicitation;
      const nested = Number((_b = sol == null ? void 0 : sol.prestationId) != null ? _b : (_a = sol == null ? void 0 : sol.prestation) == null ? void 0 : _a.id);
      return Number.isFinite(nested) && nested > 0 ? nested : null;
    }
    async function loadReviews(prestationId) {
      var _a, _b;
      reviewsLoading.value = true;
      try {
        const data = await $fetch(
          joinApi(config.public.apiBase, ApiEndpoints.publicCotation)
        );
        const raw = Array.isArray(data) ? data : (_b = (_a = data == null ? void 0 : data.cotation) != null ? _a : data == null ? void 0 : data.cotations) != null ? _b : [];
        reviews.value = (Array.isArray(raw) ? raw : []).filter((item) => reviewPrestationId(item) === prestationId).map((item) => {
          var _a2, _b2, _c;
          return {
            id: Number(item.id) || 0,
            userId: Number(item.userId) || null,
            sollicitationId: Number(item.sollicitationId) || null,
            name: String(item.name || ((_a2 = item.user) == null ? void 0 : _a2.fullName) || ((_b2 = item.user) == null ? void 0 : _b2.username) || "Client").trim(),
            profile: item.profile || ((_c = item.user) == null ? void 0 : _c.profilePicture) || null,
            cote: Math.min(5, Math.max(0, Number(item.cote) || 0)),
            commentaire: String(item.commentaire || "").trim(),
            createdAt: item.createdAt ? String(item.createdAt) : null
          };
        }).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
      } catch {
        reviews.value = [];
      } finally {
        reviewsLoading.value = false;
      }
    }
    const averageRating = computed(() => {
      if (!reviews.value.length) return null;
      const total = reviews.value.reduce((sum, review) => sum + review.cote, 0);
      return total / reviews.value.length;
    });
    const averageLabel = computed(
      () => averageRating.value == null ? "" : averageRating.value.toFixed(1).replace(".", ",")
    );
    function formatReviewDate(value) {
      if (!value) return "";
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return "";
      return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" }).format(date);
    }
    function reviewInitials(name) {
      const parts = name.split(/\s+/).filter(Boolean);
      if (!parts.length) return "?";
      if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
      return (parts[0].slice(0, 1) + parts[parts.length - 1].slice(0, 1)).toUpperCase();
    }
    const currentUserId = computed(() => {
      var _a, _b, _c;
      const raw = (_c = (_a = authStore.user) == null ? void 0 : _a.userId) != null ? _c : (_b = authStore.user) == null ? void 0 : _b.id;
      const id = Number(raw);
      return Number.isFinite(id) && id > 0 ? id : null;
    });
    const mySolicitation = computed(() => {
      var _a, _b, _c;
      const prestationId = Number(serviceId.value);
      if (!prestationId || !currentUserId.value) return null;
      const mine = solicitationStore.userSolicitations.filter((item) => Number(item.prestationId) === prestationId).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
      const reviewed = reviews.value.find((review) => review.userId === currentUserId.value);
      if (reviewed == null ? void 0 : reviewed.sollicitationId) {
        return (_b = (_a = mine.find((item) => item.id === reviewed.sollicitationId)) != null ? _a : mine[0]) != null ? _b : null;
      }
      return (_c = mine[0]) != null ? _c : null;
    });
    const myReview = computed(
      () => {
        var _a;
        return (_a = reviews.value.find((review) => review.userId != null && review.userId === currentUserId.value)) != null ? _a : null;
      }
    );
    const reviewCote = ref(0);
    const reviewComment = ref("");
    const reviewSending = ref(false);
    const solicitationsReady = ref(false);
    function syncReviewForm() {
      var _a, _b;
      reviewCote.value = ((_a = myReview.value) == null ? void 0 : _a.cote) ? Math.round(myReview.value.cote) : 0;
      reviewComment.value = ((_b = myReview.value) == null ? void 0 : _b.commentaire) || "";
    }
    watch(serviceId, (id) => {
      if (id) loadReviews(Number(id));
    }, { immediate: true });
    watch(myReview, () => syncReviewForm());
    authStore.checkSession();
    const isModalOpen = ref(false);
    const contactProvider = () => {
      isModalOpen.value = true;
    };
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d;
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen" }, _attrs))} data-v-28f37bac>`);
      if (unref(isLoading) || !unref(service)) {
        _push(`<div data-v-28f37bac>`);
        _push(ssrRenderComponent(DetailShimmer, { type: "service" }, null, _parent));
        _push(`</div>`);
      } else if (!unref(service)) {
        _push(`<div class="min-h-screen flex flex-col items-center justify-center space-y-4" data-v-28f37bac><div class="w-16 h-16 bg-muted rounded-full flex items-center justify-center" data-v-28f37bac>`);
        _push(ssrRenderComponent(unref(ShieldCheck), { class: "h-8 w-8 text-muted-foreground" }, null, _parent));
        _push(`</div><h2 class="text-2xl font-bold" data-v-28f37bac>Service non trouv\xE9</h2>`);
        _push(ssrRenderComponent(unref(_sfc_main$2), { onClick: goBack }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Retour aux services`);
            } else {
              return [
                createTextVNode("Retour aux services")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="min-h-screen" data-v-28f37bac>`);
        _push(ssrRenderComponent(_sfc_main$3, {
          title: unref(service).title,
          images: unref(service).images || [],
          location: unref(service).fullAddress || unref(service).location,
          badge: "Service",
          "price-hint": unref(service).price ? `\xC0 partir de ${unref(service).price}` : "",
          "is-favorite": unref(isFavorite),
          onBack: goBack,
          onFavorite: toggleFavorite,
          onShare: shareService,
          onOpen: showImg
        }, createSlots({ _: 2 }, [
          unref(reviews).length ? {
            name: "meta",
            fn: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span class="text-border" data-v-28f37bac${_scopeId}>\xB7</span><span class="inline-flex items-center gap-1 font-semibold text-foreground" data-v-28f37bac${_scopeId}>`);
                _push2(ssrRenderComponent(unref(Star), { class: "h-3.5 w-3.5 fill-amber-400 text-amber-400" }, null, _parent2, _scopeId));
                _push2(` ${ssrInterpolate(unref(averageLabel))} <span class="font-normal text-muted-foreground" data-v-28f37bac${_scopeId}>(${ssrInterpolate(unref(reviews).length)} avis)</span></span>`);
              } else {
                return [
                  createVNode("span", { class: "text-border" }, "\xB7"),
                  createVNode("span", { class: "inline-flex items-center gap-1 font-semibold text-foreground" }, [
                    createVNode(unref(Star), { class: "h-3.5 w-3.5 fill-amber-400 text-amber-400" }),
                    createTextVNode(" " + toDisplayString(unref(averageLabel)) + " ", 1),
                    createVNode("span", { class: "font-normal text-muted-foreground" }, "(" + toDisplayString(unref(reviews).length) + " avis)", 1)
                  ])
                ];
              }
            }),
            key: "0"
          } : void 0
        ]), _parent));
        _push(`<section class="relative z-40 bg-background py-10 sm:py-14" data-v-28f37bac><div class="container mx-auto px-4 sm:px-6 lg:px-8" data-v-28f37bac><div class="grid grid-cols-1 lg:grid-cols-3 gap-12" data-v-28f37bac><div class="lg:col-span-2 space-y-12" data-v-28f37bac><div class="bg-card rounded-3xl p-8 border border-border/50 shadow-sm" data-v-28f37bac><h2 class="text-2xl font-bold mb-6 flex items-center gap-2" data-v-28f37bac>`);
        _push(ssrRenderComponent(unref(ShieldCheck), { class: "h-6 w-6 text-primary" }, null, _parent));
        _push(` \xC0 propos du service </h2><div class="prose dark:prose-invert max-w-none text-muted-foreground leading-relaxed whitespace-pre-line" data-v-28f37bac>${ssrInterpolate(unref(service).description)}</div></div><div data-v-28f37bac><div class="flex items-end justify-between gap-4 mb-6" data-v-28f37bac><h2 class="text-2xl font-bold" data-v-28f37bac>Avis clients</h2>`);
        if (unref(reviews).length) {
          _push(`<p class="text-sm text-muted-foreground" data-v-28f37bac>${ssrInterpolate(unref(averageLabel))} / 5 \xB7 ${ssrInterpolate(unref(reviews).length)} avis </p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (!unref(authStore).isAuthenticated) {
          _push(`<div class="mb-6 rounded-3xl border border-border/50 bg-card p-6" data-v-28f37bac><p class="font-bold" data-v-28f37bac>Vous avez utilis\xE9 ce service ?</p><p class="mt-1 text-sm text-muted-foreground" data-v-28f37bac>Connectez-vous pour laisser une note et un commentaire.</p>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/login?redirect=${encodeURIComponent(unref(route).fullPath)}`,
            class: "mt-4 inline-flex h-11 items-center rounded-xl bg-primary px-5 text-sm font-bold text-white"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(` Se connecter `);
              } else {
                return [
                  createTextVNode(" Se connecter ")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</div>`);
        } else if (!unref(solicitationsReady)) {
          _push(`<div class="mb-6 rounded-3xl border border-border/50 bg-card p-6 text-sm text-muted-foreground" data-v-28f37bac> V\xE9rification de votre demande... </div>`);
        } else if (unref(mySolicitation)) {
          _push(`<form class="mb-6 rounded-3xl border border-border/50 bg-card p-6 shadow-sm" data-v-28f37bac><p class="font-bold" data-v-28f37bac>${ssrInterpolate(unref(myReview) ? "Modifier mon avis" : "Laisser un avis")}</p><p class="mt-1 text-sm text-muted-foreground" data-v-28f37bac>Votre note aide les autres \xE0 choisir ce prestataire.</p><div class="mt-4 flex items-center gap-1" data-v-28f37bac><!--[-->`);
          ssrRenderList(5, (star) => {
            _push(`<button type="button" class="rounded-full p-1"${ssrRenderAttr("aria-label", `${star} \xE9toile${star > 1 ? "s" : ""}`)} data-v-28f37bac>`);
            _push(ssrRenderComponent(unref(Star), {
              class: ["h-7 w-7", star <= unref(reviewCote) ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground/40"]
            }, null, _parent));
            _push(`</button>`);
          });
          _push(`<!--]--></div><textarea rows="3" maxlength="500" placeholder="D\xE9crivez votre exp\xE9rience" class="mt-4 w-full rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary" data-v-28f37bac>${ssrInterpolate(unref(reviewComment))}</textarea>`);
          _push(ssrRenderComponent(unref(_sfc_main$2), {
            type: "submit",
            class: "mt-4 rounded-xl",
            disabled: unref(reviewSending)
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(unref(reviewSending) ? "Envoi..." : unref(myReview) ? "Mettre \xE0 jour" : "Publier mon avis")}`);
              } else {
                return [
                  createTextVNode(toDisplayString(unref(reviewSending) ? "Envoi..." : unref(myReview) ? "Mettre \xE0 jour" : "Publier mon avis"), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`</form>`);
        } else {
          _push(`<div class="mb-6 rounded-3xl border border-dashed border-border bg-muted/30 p-6 text-sm text-muted-foreground" data-v-28f37bac> Envoyez d\u2019abord une demande pour ce service. Vous pourrez ensuite le noter. </div>`);
        }
        if (unref(reviewsLoading)) {
          _push(`<div class="rounded-3xl border border-border/50 bg-card p-6 text-sm text-muted-foreground" data-v-28f37bac> Chargement des avis... </div>`);
        } else if (!unref(reviews).length) {
          _push(`<div class="rounded-3xl border border-dashed border-border bg-muted/30 p-8 text-center text-muted-foreground" data-v-28f37bac> Aucun avis pour le moment. </div>`);
        } else {
          _push(`<div class="space-y-4" data-v-28f37bac><!--[-->`);
          ssrRenderList(unref(reviews), (review) => {
            _push(`<article class="rounded-3xl border border-border/50 bg-card p-6 shadow-sm" data-v-28f37bac><div class="flex items-start gap-4" data-v-28f37bac>`);
            if (review.profile) {
              _push(`<img${ssrRenderAttr("src", review.profile)}${ssrRenderAttr("alt", review.name)} class="h-12 w-12 rounded-full object-cover" data-v-28f37bac>`);
            } else {
              _push(`<div class="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary" data-v-28f37bac>${ssrInterpolate(reviewInitials(review.name))}</div>`);
            }
            _push(`<div class="min-w-0 flex-1" data-v-28f37bac><div class="flex flex-wrap items-center justify-between gap-2" data-v-28f37bac><h3 class="font-bold" data-v-28f37bac>${ssrInterpolate(review.name)}</h3>`);
            if (review.createdAt) {
              _push(`<time class="text-xs text-muted-foreground" data-v-28f37bac>${ssrInterpolate(formatReviewDate(review.createdAt))}</time>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div><div class="mt-1 flex items-center gap-0.5" data-v-28f37bac><!--[-->`);
            ssrRenderList(5, (star) => {
              _push(ssrRenderComponent(unref(Star), {
                key: star,
                class: ["h-4 w-4", star <= Math.round(review.cote) ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground/30"]
              }, null, _parent));
            });
            _push(`<!--]--></div>`);
            if (review.commentaire) {
              _push(`<p class="mt-3 text-sm leading-relaxed text-muted-foreground whitespace-pre-line" data-v-28f37bac>${ssrInterpolate(review.commentaire)}</p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div></div></article>`);
          });
          _push(`<!--]--></div>`);
        }
        _push(`</div>`);
        if (unref(service).images.length > 0) {
          _push(`<div data-v-28f37bac><h2 class="text-2xl font-bold mb-6" data-v-28f37bac>R\xE9alisations pr\xE9c\xE9dentes</h2><div class="grid grid-cols-2 md:grid-cols-4 gap-4" data-v-28f37bac><!--[-->`);
          ssrRenderList(unref(service).images, (img, idx) => {
            _push(`<div class="aspect-square rounded-2xl overflow-hidden cursor-pointer hover:opacity-90 transition-opacity relative group" data-v-28f37bac><img${ssrRenderAttr("src", img)} class="w-full h-full object-cover" data-v-28f37bac><div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" data-v-28f37bac></div></div>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="space-y-6" data-v-28f37bac><div class="sticky top-32 space-y-6" data-v-28f37bac><div class="bg-card rounded-3xl p-6 border border-border/50 shadow-lg" data-v-28f37bac><div class="text-center mb-6" data-v-28f37bac><div class="w-24 h-24 mx-auto rounded-full p-1 border-2 border-primary mb-3 relative cursor-pointer hover:scale-105 transition-transform group/profile" data-v-28f37bac><img${ssrRenderAttr("src", unref(service).provider.image)} class="w-full h-full rounded-full object-cover" data-v-28f37bac><div class="absolute inset-0 rounded-full bg-black/10 opacity-0 group-hover/profile:opacity-100 transition-opacity flex items-center justify-center" data-v-28f37bac>`);
        _push(ssrRenderComponent(unref(Maximize), { class: "h-6 w-6 text-white drop-shadow-md" }, null, _parent));
        _push(`</div><div class="absolute bottom-1 right-1 bg-green-500 rounded-full p-1 border-2 border-card text-white" data-v-28f37bac>`);
        _push(ssrRenderComponent(unref(CheckCircle2), { class: "h-3 w-3" }, null, _parent));
        _push(`</div></div><h3 class="text-xl font-bold mb-1" data-v-28f37bac>${ssrInterpolate(unref(service).provider.name)}</h3><p class="text-sm text-muted-foreground" data-v-28f37bac>${ssrInterpolate(unref(service).experience ? unref(service).experience + " ans d'exp\xE9rience" : "Nouveau prestataire")}</p></div><div class="space-y-4" data-v-28f37bac><div class="flex items-center gap-3 p-3 bg-muted/40 rounded-xl" data-v-28f37bac>`);
        _push(ssrRenderComponent(unref(Calendar), { class: "h-5 w-5 text-primary flex-shrink-0" }, null, _parent));
        _push(`<div class="flex-1" data-v-28f37bac><p class="text-xs font-medium text-muted-foreground" data-v-28f37bac>Disponible</p><p class="text-sm font-semibold break-words whitespace-normal" data-v-28f37bac>${ssrInterpolate(unref(service).availabilityDays)}</p></div></div><div class="flex items-center gap-3 p-3 bg-muted/40 rounded-xl" data-v-28f37bac>`);
        _push(ssrRenderComponent(unref(Clock), { class: "h-5 w-5 text-primary" }, null, _parent));
        _push(`<div data-v-28f37bac><p class="text-xs font-medium text-muted-foreground" data-v-28f37bac>Heures</p><p class="text-sm font-semibold" data-v-28f37bac>${ssrInterpolate(unref(service).availabilityHours)}</p></div></div></div><div class="mt-8" data-v-28f37bac>`);
        _push(ssrRenderComponent(unref(_sfc_main$2), {
          onClick: contactProvider,
          class: "w-full rounded-xl h-14 font-bold text-lg shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Demander une intervention `);
            } else {
              return [
                createTextVNode(" Demander une intervention ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<p class="text-center text-xs text-muted-foreground mt-3" data-v-28f37bac> R\xE9ponse rapide garantie </p></div></div></div></div></div></div></section>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          isOpen: unref(isModalOpen),
          serviceId: unref(serviceId),
          serviceTitle: ((_a = unref(service)) == null ? void 0 : _a.title) || "",
          minPrice: (_b = unref(service)) == null ? void 0 : _b.minPrice,
          currencyCode: (_c = unref(service)) == null ? void 0 : _c.currencyCode,
          deviseId: (_d = unref(service)) == null ? void 0 : _d.deviseId,
          onClose: ($event) => isModalOpen.value = false
        }, null, _parent));
        _push(`</div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _id_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-28f37bac"]]);

export { _id_ as default };
//# sourceMappingURL=_id_-YRf95Ze1.mjs.map
