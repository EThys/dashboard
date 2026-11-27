import { _ as __nuxt_component_0 } from './nuxt-link-kZaXe760.mjs';
import { x as useRoute, w as useAuthStore, f as usePropertyStore, v as resolveHotelRoomPrice, o as useSeoMeta, n as navigateTo, k as formatCurrency, c as useRuntimeConfig } from './server.mjs';
import { defineComponent, computed, ref, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { _ as _sfc_main$1 } from './ListingDetailHero-at7N63Bc.mjs';
import { _ as _sfc_main$2 } from './StayBookingWizard-BEU90FHn.mjs';
import { d as decodeId } from './urlObfuscator-B34PnJ0V.mjs';
import { p as propertyPublicPath } from './propertyLink-DjylkIdD.mjs';
import { d as normalizeHotel } from './propertyNormalizer-CyUBW8_R.mjs';
import { o as openPhotoLightbox } from './usePhotoLightbox-7CB3ojQl.mjs';
import { u as useReservationStore } from './reservations-7sjTCzdS.mjs';
import { t as toast } from './index-DJGQOf1Z.mjs';
import { u as useAsyncData } from './asyncData-9uuHQalb.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';
import 'pinia';
import 'vue-router';
import '@tanstack/vue-query';
import 'lucide-vue-next';
import './Button-B_RLy27J.mjs';
import 'class-variance-authority';
import 'clsx';
import 'tailwind-merge';
import './Label-Dli5dl6O.mjs';
import './CompactTimeSelect-UfFi9Yw-.mjs';
import './StayDayPicker-Dqkdw8F3.mjs';
import './transactionDisplay-GAAD372w.mjs';
import './hotelTimeline-V9VpsAu-.mjs';
import './partyExtract-C97-iyVh.mjs';
import './apiListResponse-BRFNgDZl.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[chambreId]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const config = useRuntimeConfig();
    const authStore = useAuthStore();
    const propertyStore = usePropertyStore();
    const resStore = useReservationStore();
    const hotelId = computed(() => decodeId(String(route.params.id)));
    const roomId = computed(() => decodeId(String(route.params.chambreId)));
    const { data, pending } = useAsyncData(
      () => `hotel-room-${hotelId.value}-${roomId.value}`,
      async () => {
        var _a, _b;
        const apiBase = config.public.apiBase;
        const cached = propertyStore.hotels.find((item) => {
          var _a2;
          return Number((_a2 = item.hotel) == null ? void 0 : _a2.id) === hotelId.value;
        });
        if (!cached) {
          await propertyStore.fetchHotels(apiBase, { includeRooms: false });
        }
        const row = propertyStore.hotels.find((item) => {
          var _a2;
          return Number((_a2 = item.hotel) == null ? void 0 : _a2.id) === hotelId.value;
        });
        if (!(row == null ? void 0 : row.hotel)) return null;
        const hotel2 = normalizeHotel(row);
        const room2 = (_b = (_a = hotel2.hotelChambres) == null ? void 0 : _a.find((chambre) => chambre.id === roomId.value)) != null ? _b : null;
        return { hotel: hotel2, room: room2 };
      },
      { server: false, lazy: true, watch: [hotelId, roomId] }
    );
    const hotel = computed(() => {
      var _a, _b;
      return (_b = (_a = data.value) == null ? void 0 : _a.hotel) != null ? _b : null;
    });
    const room = computed(() => {
      var _a, _b;
      return (_b = (_a = data.value) == null ? void 0 : _a.room) != null ? _b : null;
    });
    const images = computed(() => {
      var _a, _b, _c;
      return ((_b = (_a = room.value) == null ? void 0 : _a.images) == null ? void 0 : _b.length) ? room.value.images : ((_c = room.value) == null ? void 0 : _c.image) ? [room.value.image] : [];
    });
    const nightPrice = computed(() => room.value ? resolveHotelRoomPrice(room.value) : 0);
    const currencyCode = computed(() => {
      var _a;
      return ((_a = room.value) == null ? void 0 : _a.currencyLabel) || "USD";
    });
    function openLightbox(index = 0) {
      openPhotoLightbox(images.value, index);
    }
    const hotelPath = computed(() => propertyPublicPath(hotelId.value, "hotel"));
    const place = computed(() => {
      var _a, _b;
      return ((_a = hotel.value) == null ? void 0 : _a.fullAddress) || ((_b = hotel.value) == null ? void 0 : _b.location) || "";
    });
    const isSending = ref(false);
    useSeoMeta({
      title: () => {
        var _a;
        return room.value ? `${room.value.title} \u2014 ${((_a = hotel.value) == null ? void 0 : _a.title) || "H\xF4tel"}` : "Chambre";
      }
    });
    function shortTime(value) {
      const [h = "00", m = "00"] = String(value || "").split(":");
      return `${h.padStart(2, "0")}:${m.padStart(2, "0")}`;
    }
    async function onReserve(payload) {
      var _a;
      const current = room.value;
      if (!current || current.available === false || ((_a = hotel.value) == null ? void 0 : _a.sold)) return;
      if (!authStore.isAuthenticated || !authStore.user) {
        toast.error("Veuillez vous connecter pour r\xE9server.");
        return navigateTo(`/login?reason=reservation&redirect=${route.fullPath}`);
      }
      if (!authStore.user.certified) {
        toast.error("Certification requise", {
          description: "Vous devez certifier votre compte pour effectuer une r\xE9servation."
        });
        return navigateTo("/compte/certification-requise");
      }
      isSending.value = true;
      try {
        const scheduleNote = `Arriv\xE9e pr\xE9vue ${shortTime(payload.arrivalTime)} \xB7 D\xE9part pr\xE9vu ${shortTime(payload.departureTime)}`;
        const message = [payload.message.trim(), scheduleNote].filter(Boolean).join("\n\n");
        const res = await resStore.createReservation("chambre", current.id, {
          startDate: payload.startDate,
          endDate: payload.endDate,
          message,
          type: "STANDARD",
          reservationHeure: payload.arrivalTime
        });
        if (res.success) {
          toast.success("Demande de r\xE9servation envoy\xE9e !", {
            description: "L\u2019h\xF4te v\xE9rifiera la disponibilit\xE9 avant de confirmer le s\xE9jour."
          });
        } else {
          toast.error(res.message || "Impossible d\u2019envoyer la r\xE9servation.");
        }
      } catch {
        toast.error("Une erreur technique est survenue.");
      } finally {
        isSending.value = false;
      }
    }
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-background" }, _attrs))}>`);
      if (unref(pending)) {
        _push(`<div class="mx-auto max-w-5xl px-4 py-16"><div class="aspect-[2/1] animate-pulse rounded-2xl bg-muted"></div></div>`);
      } else if (!unref(hotel) || !unref(room)) {
        _push(`<div class="mx-auto max-w-xl px-4 py-24 text-center"><h1 class="text-2xl font-black">Chambre introuvable</h1><p class="mt-2 text-muted-foreground">Cette chambre n\u2019est plus publi\xE9e.</p>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: unref(hotelPath),
          class: "mt-6 inline-block text-sm font-bold text-primary"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`Retour \xE0 l\u2019h\xF4tel`);
            } else {
              return [
                createTextVNode("Retour \xE0 l\u2019h\xF4tel")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`</div>`);
      } else {
        _push(`<div class="pb-16">`);
        _push(ssrRenderComponent(_sfc_main$1, {
          title: unref(room).title,
          images: unref(images),
          location: unref(place),
          badge: "Chambre",
          "price-hint": unref(nightPrice) > 0 ? `${unref(formatCurrency)(unref(nightPrice), unref(currencyCode))} / nuit` : "",
          "show-actions": false,
          onBack: ($event) => ("navigateTo" in _ctx ? _ctx.navigateTo : unref(navigateTo))(unref(hotelPath)),
          onOpen: openLightbox
        }, {
          "below-title": withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(_component_NuxtLink, {
                to: unref(hotelPath),
                class: "text-sm font-semibold text-primary hover:underline"
              }, {
                default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                  if (_push3) {
                    _push3(`${ssrInterpolate(unref(hotel).title)}`);
                  } else {
                    return [
                      createTextVNode(toDisplayString(unref(hotel).title), 1)
                    ];
                  }
                }),
                _: 1
              }, _parent2, _scopeId));
            } else {
              return [
                createVNode(_component_NuxtLink, {
                  to: unref(hotelPath),
                  class: "text-sm font-semibold text-primary hover:underline"
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(unref(hotel).title), 1)
                  ]),
                  _: 1
                }, 8, ["to"])
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<div class="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 lg:px-8"><div class="space-y-4"><div class="flex flex-wrap gap-2"><span class="${ssrRenderClass([unref(room).available === false ? "bg-amber-500/15 text-amber-900" : "bg-emerald-500/15 text-emerald-800", "rounded-full px-3 py-1 text-xs font-bold"])}">${ssrInterpolate(unref(room).available === false ? "Indisponible" : "Disponible")}</span>`);
        if (unref(room).numberPiece != null) {
          _push(`<span class="rounded-full bg-muted px-3 py-1 text-xs font-medium">${ssrInterpolate(unref(room).numberPiece)} pi\xE8ce(s) </span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="rounded-3xl border border-border/50 bg-card p-6 sm:p-8"><h2 class="text-lg font-bold">Description</h2><p class="mt-3 whitespace-pre-line text-muted-foreground">${ssrInterpolate(unref(room).description || "Aucune description.")}</p></div></div>`);
        _push(ssrRenderComponent(_sfc_main$2, {
          "night-price": unref(nightPrice),
          "currency-code": unref(currencyCode),
          "price-hint": unref(room).priceHeure || "",
          submitting: unref(isSending),
          disabled: unref(room).available === false || unref(hotel).sold,
          onSubmit: onReserve
        }, null, _parent));
        _push(`</div></div>`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/properties/[id]/chambres/[chambreId].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=_chambreId_-D-NfS-HP.mjs.map
