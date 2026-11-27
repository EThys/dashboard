import { _ as __nuxt_component_0 } from './nuxt-link-kZaXe760.mjs';
import { defineComponent, computed, watch, ref, mergeProps, unref, withCtx, createVNode, openBlock, createBlock, createCommentVNode, toDisplayString, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
import { Info, ArrowLeft, Phone, MapPin } from 'lucide-vue-next';
import { _ as _sfc_main$2 } from './Button-B_RLy27J.mjs';
import { x as useRoute, a as useRouter, o as useSeoMeta, j as joinApi, A as ApiEndpoints, c as useRuntimeConfig } from './server.mjs';
import { d as decodeId, e as encodeId } from './urlObfuscator-B34PnJ0V.mjs';
import { D as DetailShimmer } from './DetailShimmer-CLyifArY.mjs';
import { _ as _sfc_main$1 } from './ListingDetailHero-at7N63Bc.mjs';
import { u as useFetch } from './fetch-Bkak0Wx8.mjs';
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
import '@vue/shared';
import './asyncData-9uuHQalb.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[id]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const router = useRouter();
    const config = useRuntimeConfig();
    const rawParam = computed(() => {
      var _a;
      return String((_a = route.params.id) != null ? _a : "");
    });
    const { data: payload, pending: isLoading, error } = useFetch(
      () => joinApi(config.public.apiBase, ApiEndpoints.agences),
      { key: "public-agences-detail" },
      "$3RhwMOxeP-"
      /* nuxt-injected */
    );
    const entry = computed(() => {
      var _a, _b, _c;
      const list = (_b = (_a = payload.value) == null ? void 0 : _a.data) != null ? _b : [];
      const param = rawParam.value;
      const decoded = decodeId(param);
      const byToken = list.find((row) => {
        var _a2;
        return Number((_a2 = row == null ? void 0 : row.agence) == null ? void 0 : _a2.id) === decoded;
      });
      if (byToken) return byToken;
      if (/^\d+$/.test(param)) {
        const numeric = Number(param);
        return (_c = list.find((row) => {
          var _a2;
          return Number((_a2 = row == null ? void 0 : row.agence) == null ? void 0 : _a2.id) === numeric;
        })) != null ? _c : null;
      }
      return null;
    });
    const agence = computed(() => {
      var _a, _b;
      return (_b = (_a = entry.value) == null ? void 0 : _a.agence) != null ? _b : null;
    });
    const sites = computed(() => {
      var _a, _b;
      const rows = (_b = (_a = entry.value) == null ? void 0 : _a.site) != null ? _b : [];
      return rows.map((row) => {
        const vacance = row.vacance && typeof row.vacance === "object" ? row.vacance : {};
        const images = Array.isArray(row.image) ? row.image : [];
        const first = images[0] && typeof images[0] === "object" ? images[0].path || "" : "";
        return {
          id: Number(vacance.id) || 0,
          title: String(vacance.title || "S\xE9jour"),
          description: String(vacance.description || ""),
          city: String(vacance.cityValue || ""),
          price: vacance.price,
          priceCombo: String(vacance.priceCombo || ""),
          cover: first
        };
      }).filter((site) => site.id > 0);
    });
    watch(
      [rawParam, agence],
      () => {
        var _a;
        const id = (_a = agence.value) == null ? void 0 : _a.id;
        if (id == null) return;
        const token = encodeId(id);
        if (rawParam.value !== token) {
          router.replace(`/agences/${token}`);
        }
      },
      { immediate: true }
    );
    useSeoMeta({
      title: () => {
        var _a;
        return ((_a = agence.value) == null ? void 0 : _a.name) || "Agence";
      },
      description: () => {
        var _a;
        return ((_a = agence.value) == null ? void 0 : _a.description) || "Agence partenaire CasaNayo";
      }
    });
    const goBack = () => router.back();
    const isFavorite = ref(false);
    const toggleFavorite = () => isFavorite.value = !isFavorite.value;
    const shareAgency = async () => {
      var _a;
      const title = ((_a = agence.value) == null ? void 0 : _a.name) || "";
      const url = (void 0).location.href;
      const shareText = `D\xE9couvrez l'agence ${title} sur CasaNayo. ${url}`;
      if ((void 0).share) {
        try {
          await (void 0).share({ title, text: shareText, url });
        } catch {
        }
      } else {
        (void 0).clipboard.writeText(shareText);
      }
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background" }, _attrs))} data-v-51ac80cf>`);
      if (unref(isLoading) && !agence.value) {
        _push(`<div data-v-51ac80cf>`);
        _push(ssrRenderComponent(DetailShimmer, { type: "property" }, null, _parent));
        _push(`</div>`);
      } else if (agence.value) {
        _push(`<div class="min-h-screen" data-v-51ac80cf>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          title: agence.value.name,
          images: agence.value.logo ? [agence.value.logo] : [],
          location: agence.value.address || "",
          badge: "Agence partenaire",
          "is-favorite": isFavorite.value,
          onBack: goBack,
          onFavorite: toggleFavorite,
          onShare: shareAgency
        }, null, _parent));
        _push(`<div class="container mx-auto max-w-7xl px-4 pb-24 pt-10 md:px-8 sm:pt-14" data-v-51ac80cf><div class="grid grid-cols-1 lg:grid-cols-3 gap-12" data-v-51ac80cf><div class="lg:col-span-2 space-y-12" data-v-51ac80cf><div class="bg-white rounded-[2.5rem] border border-border/40 shadow-sm p-8 md:p-10 relative overflow-hidden group" data-v-51ac80cf><div class="absolute top-0 right-0 size-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-primary/10 transition-colors" data-v-51ac80cf></div><h2 class="text-3xl font-black mb-6 flex items-center gap-4 text-slate-800" data-v-51ac80cf><div class="size-10 rounded-xl bg-primary flex items-center justify-center" data-v-51ac80cf>`);
        _push(ssrRenderComponent(unref(Info), { class: "h-6 w-6 text-white" }, null, _parent));
        _push(`</div> \xC0 propos de l&#39;agence </h2><p class="text-slate-600 text-xl leading-relaxed font-medium" data-v-51ac80cf>${ssrInterpolate(agence.value.description)}</p></div>`);
        if (sites.value.length) {
          _push(`<div class="space-y-8" data-v-51ac80cf><div class="flex items-end justify-between px-2" data-v-51ac80cf><h2 class="text-3xl font-black text-slate-800" data-v-51ac80cf>Nos Offres &amp; S\xE9jours</h2><span class="text-sm font-bold text-muted-foreground bg-muted px-4 py-1.5 rounded-full" data-v-51ac80cf>${ssrInterpolate(sites.value.length)} s\xE9jours disponibles</span></div><div class="grid grid-cols-1 md:grid-cols-2 gap-8" data-v-51ac80cf><!--[-->`);
          ssrRenderList(sites.value, (s) => {
            _push(ssrRenderComponent(_component_NuxtLink, {
              key: s.id,
              to: `/vacances/${unref(encodeId)(s.id)}`,
              class: "group bg-white rounded-[2.5rem] border border-border/40 overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2 hover:border-primary/20 flex flex-col"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`<div class="h-56 relative overflow-hidden bg-muted" data-v-51ac80cf${_scopeId}>`);
                  if (s.cover) {
                    _push2(`<img${ssrRenderAttr("src", s.cover)} alt="" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-v-51ac80cf${_scopeId}>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`<div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" data-v-51ac80cf${_scopeId}></div>`);
                  if (s.city) {
                    _push2(`<div class="absolute bottom-4 left-4" data-v-51ac80cf${_scopeId}><div class="bg-primary px-3 py-1 rounded-lg text-white text-[10px] font-black tracking-widest uppercase" data-v-51ac80cf${_scopeId}>${ssrInterpolate(s.city)}</div></div>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</div><div class="p-6 flex-1 flex flex-col gap-4" data-v-51ac80cf${_scopeId}><div class="flex-1 space-y-2" data-v-51ac80cf${_scopeId}><h3 class="text-xl font-black leading-tight text-slate-800 group-hover:text-primary transition-colors uppercase" data-v-51ac80cf${_scopeId}>${ssrInterpolate(s.title)}</h3><p class="line-clamp-2 text-sm text-slate-500 font-medium" data-v-51ac80cf${_scopeId}>${ssrInterpolate(s.description)}</p></div><div class="flex items-center justify-between pt-4 border-t border-slate-50" data-v-51ac80cf${_scopeId}><div data-v-51ac80cf${_scopeId}><p class="text-xs font-black text-slate-400 uppercase tracking-widest mb-0.5" data-v-51ac80cf${_scopeId}>\xC0 partir de</p><p class="text-2xl font-black text-primary" data-v-51ac80cf${_scopeId}>${ssrInterpolate(s.price)}<span class="text-base ml-0.5" data-v-51ac80cf${_scopeId}>$</span>`);
                  if (s.priceCombo) {
                    _push2(`<span class="text-[10px] font-bold text-slate-400 ml-1 uppercase" data-v-51ac80cf${_scopeId}>/ ${ssrInterpolate(s.priceCombo)}</span>`);
                  } else {
                    _push2(`<!---->`);
                  }
                  _push2(`</p></div><div class="size-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all text-slate-400" data-v-51ac80cf${_scopeId}>`);
                  _push2(ssrRenderComponent(unref(ArrowLeft), { class: "size-5 rotate-180" }, null, _parent2, _scopeId));
                  _push2(`</div></div></div>`);
                } else {
                  return [
                    createVNode("div", { class: "h-56 relative overflow-hidden bg-muted" }, [
                      s.cover ? (openBlock(), createBlock("img", {
                        key: 0,
                        src: s.cover,
                        alt: "",
                        class: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      }, null, 8, ["src"])) : createCommentVNode("", true),
                      createVNode("div", { class: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" }),
                      s.city ? (openBlock(), createBlock("div", {
                        key: 1,
                        class: "absolute bottom-4 left-4"
                      }, [
                        createVNode("div", { class: "bg-primary px-3 py-1 rounded-lg text-white text-[10px] font-black tracking-widest uppercase" }, toDisplayString(s.city), 1)
                      ])) : createCommentVNode("", true)
                    ]),
                    createVNode("div", { class: "p-6 flex-1 flex flex-col gap-4" }, [
                      createVNode("div", { class: "flex-1 space-y-2" }, [
                        createVNode("h3", { class: "text-xl font-black leading-tight text-slate-800 group-hover:text-primary transition-colors uppercase" }, toDisplayString(s.title), 1),
                        createVNode("p", { class: "line-clamp-2 text-sm text-slate-500 font-medium" }, toDisplayString(s.description), 1)
                      ]),
                      createVNode("div", { class: "flex items-center justify-between pt-4 border-t border-slate-50" }, [
                        createVNode("div", null, [
                          createVNode("p", { class: "text-xs font-black text-slate-400 uppercase tracking-widest mb-0.5" }, "\xC0 partir de"),
                          createVNode("p", { class: "text-2xl font-black text-primary" }, [
                            createTextVNode(toDisplayString(s.price), 1),
                            createVNode("span", { class: "text-base ml-0.5" }, "$"),
                            s.priceCombo ? (openBlock(), createBlock("span", {
                              key: 0,
                              class: "text-[10px] font-bold text-slate-400 ml-1 uppercase"
                            }, "/ " + toDisplayString(s.priceCombo), 1)) : createCommentVNode("", true)
                          ])
                        ]),
                        createVNode("div", { class: "size-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all text-slate-400" }, [
                          createVNode(unref(ArrowLeft), { class: "size-5 rotate-180" })
                        ])
                      ])
                    ])
                  ];
                }
              }),
              _: 2
            }, _parent));
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="space-y-6" data-v-51ac80cf><div class="sticky top-32 space-y-6" data-v-51ac80cf><div class="bg-white rounded-2xl p-8 border border-slate-100 shadow-xl text-slate-800 relative overflow-hidden group" data-v-51ac80cf><div class="absolute -right-8 -top-8 size-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all" data-v-51ac80cf></div><h3 class="text-2xl font-black mb-8 relative z-10" data-v-51ac80cf>Contact Direct</h3><div class="space-y-6 relative z-10" data-v-51ac80cf>`);
        if (agence.value.phone1) {
          _push(`<div class="flex items-center gap-4 group/item" data-v-51ac80cf><div class="size-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover/item:bg-primary transition-colors" data-v-51ac80cf>`);
          _push(ssrRenderComponent(unref(Phone), { class: "size-6 text-primary group-hover/item:text-white" }, null, _parent));
          _push(`</div><div class="flex-1" data-v-51ac80cf><p class="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] mb-0.5" data-v-51ac80cf>T\xE9l\xE9phone Principal</p><a${ssrRenderAttr("href", `tel:${agence.value.phone1}`)} class="font-bold text-lg hover:text-primary transition-colors" data-v-51ac80cf>${ssrInterpolate(agence.value.phone1)}</a></div></div>`);
        } else {
          _push(`<!---->`);
        }
        if (agence.value.phone2) {
          _push(`<div class="flex items-center gap-4 group/item" data-v-51ac80cf><div class="size-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover/item:bg-primary transition-colors" data-v-51ac80cf>`);
          _push(ssrRenderComponent(unref(Phone), { class: "size-6 text-primary group-hover/item:text-white" }, null, _parent));
          _push(`</div><div class="flex-1" data-v-51ac80cf><p class="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] mb-0.5" data-v-51ac80cf>T\xE9l\xE9phone Secondaire</p><a${ssrRenderAttr("href", `tel:${agence.value.phone2}`)} class="font-bold text-lg hover:text-primary transition-colors" data-v-51ac80cf>${ssrInterpolate(agence.value.phone2)}</a></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="flex items-start gap-4 group/item" data-v-51ac80cf><div class="size-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover/item:bg-primary transition-colors" data-v-51ac80cf>`);
        _push(ssrRenderComponent(unref(MapPin), { class: "size-6 text-primary group-hover/item:text-white" }, null, _parent));
        _push(`</div><div class="flex-1" data-v-51ac80cf><p class="text-[9px] font-black uppercase text-slate-400 tracking-[0.2em] mb-0.5" data-v-51ac80cf>Localisation</p><p class="font-bold text-sm leading-relaxed text-slate-600" data-v-51ac80cf>${ssrInterpolate(agence.value.address)}</p></div></div></div><div class="mt-10 pt-8 border-t border-slate-50 relative z-10" data-v-51ac80cf>`);
        _push(ssrRenderComponent(unref(_sfc_main$2), { class: "w-full h-14 rounded-xl bg-primary hover:bg-primary/90 text-white font-black text-lg shadow-xl shadow-primary/20 transition-all hover:-translate-y-1" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(` Contacter l&#39;agence `);
            } else {
              return [
                createTextVNode(" Contacter l'agence ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div></div></div></div></div></div>`);
      } else if (unref(error) || !agence.value) {
        _push(`<div class="min-h-screen flex items-center justify-center px-4 bg-slate-50" data-v-51ac80cf><div class="max-w-md w-full p-12 bg-white rounded-[3rem] border border-border shadow-2xl text-center" data-v-51ac80cf><h2 class="text-3xl font-black mb-3 text-slate-800" data-v-51ac80cf>Oups !</h2><p class="text-slate-500 mb-8 font-medium leading-relaxed" data-v-51ac80cf>Impossible de charger les informations de cette agence pour le moment. Veuillez r\xE9essayer plus tard.</p>`);
        _push(ssrRenderComponent(unref(_sfc_main$2), {
          onClick: goBack,
          class: "w-full h-14 rounded-2xl font-black"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Retourner \xE0 la liste`);
            } else {
              return [
                createTextVNode("Retourner \xE0 la liste")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/agences/[id].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _id_ = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-51ac80cf"]]);

export { _id_ as default };
//# sourceMappingURL=_id_-DM9kJX19.mjs.map
