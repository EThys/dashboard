import { defineComponent, ref, reactive, computed, mergeProps, unref, withCtx, createVNode, createTextVNode, openBlock, createBlock, createCommentVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderComponent } from 'vue/server-renderer';
import { Check, CalendarDays, Clock3, MessageSquare, ArrowLeft, ArrowRight, Loader2 } from 'lucide-vue-next';
import { _ as _sfc_main$4 } from './Button-B_RLy27J.mjs';
import { _ as _sfc_main$3 } from './Label-Dli5dl6O.mjs';
import { _ as _sfc_main$2 } from './CompactTimeSelect-UfFi9Yw-.mjs';
import { _ as _sfc_main$1 } from './StayDayPicker-Dqkdw8F3.mjs';
import { k as formatCurrency } from './server.mjs';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "StayBookingWizard",
  __ssrInlineRender: true,
  props: {
    nightPrice: { default: 0 },
    currencyCode: { default: "USD" },
    priceHint: { default: "" },
    submitting: { type: Boolean, default: false },
    disabled: { type: Boolean, default: false }
  },
  emits: ["submit"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const step = ref(1);
    const form = reactive({
      startDate: "",
      endDate: "",
      arrivalTime: "14:00:00",
      departureTime: "11:00:00",
      message: ""
    });
    const steps = [
      { id: 1, label: "Arriv\xE9e", hint: "Date & heure" },
      { id: 2, label: "D\xE9part", hint: "Date & heure" },
      { id: 3, label: "Confirmer", hint: "Message" }
    ];
    const nights = computed(() => {
      if (!form.startDate || !form.endDate) return 0;
      const a = /* @__PURE__ */ new Date(`${form.startDate}T12:00:00`);
      const b = /* @__PURE__ */ new Date(`${form.endDate}T12:00:00`);
      return Math.max(0, Math.round((b.getTime() - a.getTime()) / 864e5));
    });
    const stayTotal = computed(() => {
      if (!nights.value || props.nightPrice <= 0) return null;
      return props.nightPrice * nights.value;
    });
    function shortTime(value) {
      const [h = "00", m = "00"] = String(value || "").split(":");
      return `${h.padStart(2, "0")}:${m.padStart(2, "0")}`;
    }
    function formatDay(iso) {
      if (!iso) return "\u2014";
      const d = /* @__PURE__ */ new Date(`${iso}T12:00:00`);
      return d.toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
    }
    const canNext = computed(() => {
      if (step.value === 1) return !!form.startDate && !!form.arrivalTime;
      if (step.value === 2) return !!form.endDate && form.endDate > form.startDate && !!form.departureTime;
      return true;
    });
    function goNext() {
      if (!canNext.value) return;
      if (step.value < 3) step.value += 1;
    }
    function goBack() {
      if (step.value > 1) step.value -= 1;
    }
    function submit() {
      if (props.disabled || props.submitting || !canNext.value) return;
      if (!form.startDate || !form.endDate) return;
      emit("submit", { ...form });
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<section${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-md" }, _attrs))}><div class="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-lg shadow-black/5"><div class="border-b border-border/50 bg-gradient-to-br from-primary/[0.07] via-background to-background px-4 py-4 sm:px-5"><div class="flex flex-wrap items-end justify-between gap-2"><div><p class="text-[10px] font-black uppercase tracking-[0.2em] text-primary">R\xE9servation</p><h2 class="mt-0.5 text-xl font-black tracking-tight text-foreground">Planifier le s\xE9jour</h2>`);
      if (__props.priceHint || __props.nightPrice > 0) {
        _push(`<p class="mt-0.5 text-xs text-muted-foreground">${ssrInterpolate(__props.priceHint || `${unref(formatCurrency)(__props.nightPrice, __props.currencyCode)} / nuit`)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><p class="rounded-full bg-muted px-2.5 py-1 text-[11px] font-bold text-muted-foreground">${ssrInterpolate(unref(step))} / 3 </p></div><ol class="mt-4 grid grid-cols-3 gap-1.5"><!--[-->`);
      ssrRenderList(steps, (item) => {
        _push(`<li class="${ssrRenderClass([
          unref(step) === item.id ? "border-primary/40 bg-primary/10" : unref(step) > item.id ? "border-emerald-500/30 bg-emerald-500/10" : "border-border/60 bg-background/70",
          "rounded-xl border px-2 py-2 transition"
        ])}"><div class="flex items-center gap-1.5"><span class="${ssrRenderClass([
          unref(step) > item.id ? "bg-emerald-500 text-white" : unref(step) === item.id ? "bg-primary text-white" : "bg-muted text-muted-foreground",
          "grid size-5 place-items-center rounded-full text-[10px] font-black"
        ])}">`);
        if (unref(step) > item.id) {
          _push(ssrRenderComponent(unref(Check), { class: "h-3 w-3" }, null, _parent));
        } else {
          _push(`<!--[-->${ssrInterpolate(item.id)}<!--]-->`);
        }
        _push(`</span><div class="min-w-0"><p class="truncate text-[11px] font-bold text-foreground">${ssrInterpolate(item.label)}</p></div></div></li>`);
      });
      _push(`<!--]--></ol></div><div class="space-y-4 px-4 py-4 sm:px-5">`);
      if (unref(step) === 1) {
        _push(`<div class="space-y-4"><div class="flex items-center gap-2 text-sm font-bold text-foreground">`);
        _push(ssrRenderComponent(unref(CalendarDays), { class: "h-4 w-4 text-primary" }, null, _parent));
        _push(` Date d\u2019arriv\xE9e </div>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          modelValue: unref(form).startDate,
          "onUpdate:modelValue": ($event) => unref(form).startDate = $event
        }, null, _parent));
        _push(`<div class="space-y-2"><div class="flex items-center gap-2 text-sm font-bold text-foreground">`);
        _push(ssrRenderComponent(unref(Clock3), { class: "h-4 w-4 text-primary" }, null, _parent));
        _push(` Heure d\u2019arriv\xE9e </div>`);
        _push(ssrRenderComponent(_sfc_main$2, {
          modelValue: unref(form).arrivalTime,
          "onUpdate:modelValue": ($event) => unref(form).arrivalTime = $event
        }, null, _parent));
        _push(`</div></div>`);
      } else if (unref(step) === 2) {
        _push(`<div class="space-y-4"><div class="rounded-xl border border-border/60 bg-muted/30 px-3 py-2.5 text-sm"><p class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Arriv\xE9e choisie</p><p class="mt-0.5 font-bold text-foreground">${ssrInterpolate(formatDay(unref(form).startDate))} \xB7 ${ssrInterpolate(shortTime(unref(form).arrivalTime))}</p></div><div class="flex items-center gap-2 text-sm font-bold text-foreground">`);
        _push(ssrRenderComponent(unref(CalendarDays), { class: "h-4 w-4 text-primary" }, null, _parent));
        _push(` Date de d\xE9part </div>`);
        _push(ssrRenderComponent(_sfc_main$1, {
          modelValue: unref(form).endDate,
          "onUpdate:modelValue": ($event) => unref(form).endDate = $event,
          "after-date": unref(form).startDate
        }, null, _parent));
        _push(`<div class="space-y-2"><div class="flex items-center gap-2 text-sm font-bold text-foreground">`);
        _push(ssrRenderComponent(unref(Clock3), { class: "h-4 w-4 text-primary" }, null, _parent));
        _push(` Heure de d\xE9part </div>`);
        _push(ssrRenderComponent(_sfc_main$2, {
          modelValue: unref(form).departureTime,
          "onUpdate:modelValue": ($event) => unref(form).departureTime = $event
        }, null, _parent));
        _push(`</div></div>`);
      } else {
        _push(`<div class="space-y-5"><div class="grid gap-3 sm:grid-cols-2"><div class="rounded-2xl border border-border/60 bg-muted/25 p-4"><p class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Arriv\xE9e</p><p class="mt-1 text-lg font-black text-foreground">${ssrInterpolate(formatDay(unref(form).startDate))}</p><p class="text-sm font-semibold text-primary">${ssrInterpolate(shortTime(unref(form).arrivalTime))}</p></div><div class="rounded-2xl border border-border/60 bg-muted/25 p-4"><p class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">D\xE9part</p><p class="mt-1 text-lg font-black text-foreground">${ssrInterpolate(formatDay(unref(form).endDate))}</p><p class="text-sm font-semibold text-primary">${ssrInterpolate(shortTime(unref(form).departureTime))}</p></div></div>`);
        if (unref(stayTotal) != null) {
          _push(`<div class="flex items-center justify-between rounded-2xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm"><span class="text-muted-foreground">${ssrInterpolate(unref(nights))} nuit${ssrInterpolate(unref(nights) > 1 ? "s" : "")} \xD7 ${ssrInterpolate(unref(formatCurrency)(__props.nightPrice, __props.currencyCode))}</span><span class="text-lg font-black text-foreground">${ssrInterpolate(unref(formatCurrency)(unref(stayTotal), __props.currencyCode))}</span></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div class="space-y-2">`);
        _push(ssrRenderComponent(unref(_sfc_main$3), { class: "flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground" }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(ssrRenderComponent(unref(MessageSquare), { class: "h-3.5 w-3.5" }, null, _parent2, _scopeId));
              _push2(` Message (optionnel) `);
            } else {
              return [
                createVNode(unref(MessageSquare), { class: "h-3.5 w-3.5" }),
                createTextVNode(" Message (optionnel) ")
              ];
            }
          }),
          _: 1
        }, _parent));
        _push(`<textarea class="min-h-[100px] w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm" placeholder="Besoin particulier, heure approximative, nombre de voyageurs\u2026">${ssrInterpolate(unref(form).message)}</textarea></div></div>`);
      }
      _push(`<div class="flex flex-col-reverse gap-3 border-t border-border/50 pt-5 sm:flex-row sm:items-center sm:justify-between">`);
      if (unref(step) > 1) {
        _push(ssrRenderComponent(unref(_sfc_main$4), {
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
        _push(`<div class="hidden sm:block"></div>`);
      }
      if (unref(step) < 3) {
        _push(ssrRenderComponent(unref(_sfc_main$4), {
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
        _push(ssrRenderComponent(unref(_sfc_main$4), {
          type: "button",
          class: "h-12 rounded-xl px-8 font-bold",
          disabled: __props.disabled || __props.submitting || !unref(form).startDate || !unref(form).endDate,
          onClick: submit
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              if (__props.submitting) {
                _push2(ssrRenderComponent(unref(Loader2), { class: "mr-2 h-4 w-4 animate-spin" }, null, _parent2, _scopeId));
              } else {
                _push2(`<!---->`);
              }
              _push2(` Envoyer la demande `);
            } else {
              return [
                __props.submitting ? (openBlock(), createBlock(unref(Loader2), {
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
      _push(`</div></div></div></section>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/front/StayBookingWizard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=StayBookingWizard-BEU90FHn.mjs.map
