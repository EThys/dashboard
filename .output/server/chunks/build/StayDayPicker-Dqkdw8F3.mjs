import { defineComponent, computed, ref, watch, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrIncludeBooleanAttr, ssrRenderClass } from 'vue/server-renderer';
import { ChevronLeft, ChevronRight } from 'lucide-vue-next';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "StayDayPicker",
  __ssrInlineRender: true,
  props: {
    modelValue: {},
    minDate: {},
    afterDate: {}
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const WEEKDAYS = ["Lu", "Ma", "Me", "Je", "Ve", "Sa", "Di"];
    function localIso(date) {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    }
    function parseIso(value) {
      if (!value) return null;
      const match = String(value).match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (!match) return null;
      return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    }
    function startOfMonth(date) {
      return new Date(date.getFullYear(), date.getMonth(), 1);
    }
    const effectiveMin = computed(() => {
      const today = localIso(/* @__PURE__ */ new Date());
      const min = props.minDate || today;
      if (props.afterDate) {
        const after = parseIso(props.afterDate);
        if (!after) return min;
        after.setDate(after.getDate() + 1);
        const next = localIso(after);
        return next > min ? next : min;
      }
      return min;
    });
    const view = ref(startOfMonth(parseIso(props.modelValue) || parseIso(effectiveMin.value) || /* @__PURE__ */ new Date()));
    watch(
      () => props.modelValue,
      (value) => {
        const d = parseIso(value);
        if (d) view.value = startOfMonth(d);
      }
    );
    const monthLabel = computed(
      () => view.value.toLocaleDateString("fr-FR", { month: "short", year: "numeric" })
    );
    const cells = computed(() => {
      const first = startOfMonth(view.value);
      const startWeekday = (first.getDay() + 6) % 7;
      const daysInMonth = new Date(view.value.getFullYear(), view.value.getMonth() + 1, 0).getDate();
      const out = [];
      for (let i = 0; i < startWeekday; i++) out.push(null);
      for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(view.value.getFullYear(), view.value.getMonth(), day);
        out.push({ iso: localIso(date), day });
      }
      while (out.length % 7 !== 0) out.push(null);
      return out;
    });
    function isDisabled(iso) {
      return iso < effectiveMin.value;
    }
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "mx-auto w-full max-w-[280px] overflow-hidden rounded-xl border border-border/60 bg-card" }, _attrs))}><div class="flex items-center justify-between px-2 pb-0.5 pt-2"><button type="button" class="rounded-full p-1.5 text-foreground transition hover:bg-muted" aria-label="Mois pr\xE9c\xE9dent">`);
      _push(ssrRenderComponent(unref(ChevronLeft), { class: "h-3.5 w-3.5" }, null, _parent));
      _push(`</button><p class="text-xs font-black capitalize tracking-tight">${ssrInterpolate(unref(monthLabel))}</p><button type="button" class="rounded-full p-1.5 text-foreground transition hover:bg-muted" aria-label="Mois suivant">`);
      _push(ssrRenderComponent(unref(ChevronRight), { class: "h-3.5 w-3.5" }, null, _parent));
      _push(`</button></div><div class="grid grid-cols-7 px-1.5 text-center"><!--[-->`);
      ssrRenderList(WEEKDAYS, (day) => {
        _push(`<span class="py-0.5 text-[9px] font-bold uppercase tracking-wider text-muted-foreground">${ssrInterpolate(day)}</span>`);
      });
      _push(`<!--]--></div><div class="grid grid-cols-7 gap-0.5 px-1.5 pb-2"><!--[-->`);
      ssrRenderList(unref(cells), (cell, index) => {
        _push(`<!--[-->`);
        if (!cell) {
          _push(`<div class="h-8"></div>`);
        } else {
          _push(`<button type="button"${ssrIncludeBooleanAttr(isDisabled(cell.iso)) ? " disabled" : ""} class="${ssrRenderClass([[
            isDisabled(cell.iso) && "cursor-not-allowed text-muted-foreground/35",
            !isDisabled(cell.iso) && cell.iso !== __props.modelValue && "hover:bg-primary/10",
            cell.iso === __props.modelValue && "bg-primary text-primary-foreground shadow-sm shadow-primary/20"
          ], "h-8 rounded-lg text-xs font-semibold transition"])}">${ssrInterpolate(cell.day)}</button>`);
        }
        _push(`<!--]-->`);
      });
      _push(`<!--]--></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/front/StayDayPicker.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=StayDayPicker-Dqkdw8F3.mjs.map
