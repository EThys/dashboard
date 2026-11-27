import { defineComponent, mergeProps, unref, withCtx, createVNode, computed, ref, watch, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderSlot, ssrRenderList, ssrRenderAttr, ssrRenderClass } from 'vue/server-renderer';
import { ArrowLeft, MapPin, Heart, Share2, Grid2x2, Maximize } from 'lucide-vue-next';
import { _ as _sfc_main$2 } from './Button-B_RLy27J.mjs';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ListingPhotoMosaic",
  __ssrInlineRender: true,
  props: {
    images: {},
    alt: { default: "Photo" },
    sideCount: { default: 4 }
  },
  emits: ["open"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const urls = computed(() => (props.images || []).filter(Boolean));
    const main = computed(() => urls.value[0] || "");
    const side = computed(() => urls.value.slice(1, 1 + props.sideCount));
    const hasMosaic = computed(() => urls.value.length > 1);
    const mobileScroller = ref(null);
    const mobileIndex = ref(0);
    watch(
      () => urls.value.join("|"),
      () => {
        mobileIndex.value = 0;
        if (mobileScroller.value) mobileScroller.value.scrollLeft = 0;
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "listing-photo-mosaic relative w-full overflow-hidden rounded-none bg-muted sm:rounded-xl md:rounded-2xl" }, _attrs))}><div class="md:hidden">`);
      if (urls.value.length) {
        _push(`<div class="flex aspect-[4/3] w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden"><!--[-->`);
        ssrRenderList(urls.value, (url, index) => {
          _push(`<button type="button" class="relative h-full w-full shrink-0 snap-center basis-full"${ssrRenderAttr("aria-label", `Voir la photo ${index + 1} sur ${urls.value.length}`)}><img${ssrRenderAttr("src", url)}${ssrRenderAttr("alt", index === 0 ? __props.alt : `${__props.alt} ${index + 1}`)} class="h-full w-full object-cover"${ssrRenderAttr("loading", index === 0 ? "eager" : "lazy")} decoding="async"></button>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<div class="flex aspect-[4/3] w-full items-center justify-center text-muted-foreground/50">`);
        _push(ssrRenderComponent(unref(Grid2x2), { class: "h-12 w-12" }, null, _parent));
        _push(`</div>`);
      }
      if (urls.value.length > 1) {
        _push(`<div class="pointer-events-none absolute inset-x-0 bottom-14 flex justify-center gap-1.5"><!--[-->`);
        ssrRenderList(urls.value.slice(0, 8), (_, index) => {
          _push(`<span class="${ssrRenderClass([index === mobileIndex.value ? "w-4 bg-white" : "w-1.5 bg-white/55", "h-1.5 rounded-full transition-all"])}"></span>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      if (urls.value.length > 1) {
        _push(`<div class="absolute left-3 top-3 rounded-md bg-black/55 px-2 py-1 text-[11px] font-semibold tabular-nums text-white">${ssrInterpolate(mobileIndex.value + 1)} / ${ssrInterpolate(urls.value.length)}</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (main.value) {
        _push(`<div class="${ssrRenderClass([hasMosaic.value ? "grid-cols-4 grid-rows-2 gap-2" : "grid-cols-1", "relative hidden aspect-[2/1] w-full md:grid"])}"><button type="button" class="${ssrRenderClass([!hasMosaic.value ? "col-span-4 row-span-2" : "", "relative col-span-2 row-span-2 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"])}"${ssrRenderAttr("aria-label", `Voir la photo 1 sur ${urls.value.length}`)}><img${ssrRenderAttr("src", main.value)}${ssrRenderAttr("alt", __props.alt)} class="h-full w-full object-cover transition duration-300 hover:brightness-[0.92]" loading="eager" decoding="async"></button><!--[-->`);
        ssrRenderList(side.value, (url, i) => {
          _push(`<button type="button" class="relative min-h-0 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"${ssrRenderAttr("aria-label", `Voir la photo ${i + 2} sur ${urls.value.length}`)}><img${ssrRenderAttr("src", url)}${ssrRenderAttr("alt", `${__props.alt} ${i + 2}`)} class="h-full w-full object-cover transition duration-300 hover:brightness-[0.92]" loading="lazy" decoding="async"></button>`);
        });
        _push(`<!--]--><!--[-->`);
        ssrRenderList(Math.max(0, __props.sideCount - side.value.length), (n) => {
          _push(`<div class="bg-muted/80" aria-hidden="true"></div>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      if (!main.value) {
        _push(`<div class="hidden aspect-[2/1] w-full items-center justify-center text-muted-foreground/50 md:flex">`);
        _push(ssrRenderComponent(unref(Grid2x2), { class: "h-12 w-12" }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (urls.value.length) {
        _push(`<button type="button" class="absolute bottom-3 right-3 z-10 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-lg border border-foreground/15 bg-background/95 px-2.5 py-1.5 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm transition hover:bg-background sm:bottom-4 sm:right-4 sm:gap-2 sm:px-3 sm:py-2 sm:text-sm">`);
        _push(ssrRenderComponent(unref(Maximize), { class: "h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" }, null, _parent));
        _push(`<span class="truncate sm:hidden">Photos</span><span class="hidden truncate sm:inline">Afficher toutes les photos</span>`);
        if (urls.value.length > 1) {
          _push(`<span class="tabular-nums text-muted-foreground">(${ssrInterpolate(urls.value.length)})</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/front/ListingPhotoMosaic.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ListingDetailHero",
  __ssrInlineRender: true,
  props: {
    title: {},
    images: { default: () => [] },
    location: { default: "" },
    badge: { default: "" },
    priceHint: { default: "" },
    showActions: { type: Boolean, default: true },
    isFavorite: { type: Boolean, default: false },
    showBack: { type: Boolean, default: true }
  },
  emits: ["back", "favorite", "share", "open"],
  setup(__props, { emit: __emit }) {
    const emit = __emit;
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "border-b border-border/40 bg-background" }, _attrs))}><div class="md:hidden">`);
      _push(ssrRenderComponent(_sfc_main$1, {
        images: __props.images || [],
        alt: __props.title,
        onOpen: (i) => emit("open", i)
      }, null, _parent));
      _push(`<div class="container mx-auto px-4 pt-4 pb-6 sm:px-6">`);
      if (__props.showBack) {
        _push(`<button type="button" class="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground">`);
        _push(ssrRenderComponent(unref(ArrowLeft), { class: "h-4 w-4" }, null, _parent));
        _push(` Retour </button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="flex items-start justify-between gap-3"><div class="min-w-0 space-y-2"><h1 class="text-2xl font-black tracking-tight text-foreground leading-tight">${ssrInterpolate(__props.title)}</h1><p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">`);
      if (__props.location) {
        _push(`<span class="inline-flex items-center gap-1.5">`);
        _push(ssrRenderComponent(unref(MapPin), { class: "h-3.5 w-3.5 shrink-0 text-primary" }, null, _parent));
        _push(` ${ssrInterpolate(__props.location)}</span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.badge) {
        _push(`<!--[-->`);
        if (__props.location) {
          _push(`<span class="text-border">\xB7</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span>${ssrInterpolate(__props.badge)}</span><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (__props.priceHint) {
        _push(`<!--[-->`);
        if (__props.location || __props.badge) {
          _push(`<span class="text-border">\xB7</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="font-semibold text-foreground">${ssrInterpolate(__props.priceHint)}</span><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "meta", {}, null, _push, _parent);
      _push(`</p>`);
      ssrRenderSlot(_ctx.$slots, "below-title", {}, null, _push, _parent);
      _push(`</div>`);
      if (__props.showActions) {
        _push(`<div class="flex shrink-0 gap-2">`);
        ssrRenderSlot(_ctx.$slots, "actions", {}, () => {
          _push(ssrRenderComponent(unref(_sfc_main$2), {
            type: "button",
            size: "icon",
            variant: "outline",
            class: "h-10 w-10 rounded-full",
            onClick: ($event) => emit("favorite")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(Heart), {
                  class: ["h-4 w-4", { "fill-red-500 text-red-500": __props.isFavorite }]
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode(unref(Heart), {
                    class: ["h-4 w-4", { "fill-red-500 text-red-500": __props.isFavorite }]
                  }, null, 8, ["class"])
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(unref(_sfc_main$2), {
            type: "button",
            size: "icon",
            variant: "outline",
            class: "h-10 w-10 rounded-full",
            onClick: ($event) => emit("share")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(Share2), { class: "h-4 w-4" }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode(unref(Share2), { class: "h-4 w-4" })
                ];
              }
            }),
            _: 1
          }, _parent));
        }, _push, _parent);
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div></div><div class="container mx-auto hidden px-4 pt-6 sm:px-6 lg:px-8 md:block"><div class="mb-5 flex flex-wrap items-start justify-between gap-4"><div class="min-w-0 space-y-2">`);
      if (__props.showBack) {
        _push(`<button type="button" class="mb-1 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground">`);
        _push(ssrRenderComponent(unref(ArrowLeft), { class: "h-4 w-4" }, null, _parent));
        _push(` Retour </button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<h1 class="text-2xl font-black tracking-tight text-foreground sm:text-3xl md:text-4xl">${ssrInterpolate(__props.title)}</h1><p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">`);
      if (__props.location) {
        _push(`<span class="inline-flex items-center gap-1.5">`);
        _push(ssrRenderComponent(unref(MapPin), { class: "h-3.5 w-3.5 shrink-0 text-primary" }, null, _parent));
        _push(` ${ssrInterpolate(__props.location)}</span>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.badge) {
        _push(`<!--[-->`);
        if (__props.location) {
          _push(`<span class="text-border">\xB7</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span>${ssrInterpolate(__props.badge)}</span><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      if (__props.priceHint) {
        _push(`<!--[-->`);
        if (__props.location || __props.badge) {
          _push(`<span class="text-border">\xB7</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="font-semibold text-foreground">${ssrInterpolate(__props.priceHint)}</span><!--]-->`);
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "meta", {}, null, _push, _parent);
      _push(`</p>`);
      ssrRenderSlot(_ctx.$slots, "below-title", {}, null, _push, _parent);
      _push(`</div>`);
      if (__props.showActions) {
        _push(`<div class="flex shrink-0 gap-2">`);
        ssrRenderSlot(_ctx.$slots, "actions", {}, () => {
          _push(ssrRenderComponent(unref(_sfc_main$2), {
            type: "button",
            size: "icon",
            variant: "outline",
            class: "h-10 w-10 rounded-full",
            onClick: ($event) => emit("favorite")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(Heart), {
                  class: ["h-4 w-4", { "fill-red-500 text-red-500": __props.isFavorite }]
                }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode(unref(Heart), {
                    class: ["h-4 w-4", { "fill-red-500 text-red-500": __props.isFavorite }]
                  }, null, 8, ["class"])
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(ssrRenderComponent(unref(_sfc_main$2), {
            type: "button",
            size: "icon",
            variant: "outline",
            class: "h-10 w-10 rounded-full",
            onClick: ($event) => emit("share")
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(unref(Share2), { class: "h-4 w-4" }, null, _parent2, _scopeId));
              } else {
                return [
                  createVNode(unref(Share2), { class: "h-4 w-4" })
                ];
              }
            }),
            _: 1
          }, _parent));
        }, _push, _parent);
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      _push(ssrRenderComponent(_sfc_main$1, {
        class: "mb-8",
        images: __props.images || [],
        alt: __props.title,
        onOpen: (i) => emit("open", i)
      }, null, _parent));
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/front/ListingDetailHero.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=ListingDetailHero-at7N63Bc.mjs.map
