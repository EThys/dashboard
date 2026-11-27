import { defineComponent, computed, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderClass, ssrInterpolate, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "CompactTimeSelect",
  __ssrInlineRender: true,
  props: {
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit = __emit;
    const PRESETS = [
      { label: "10:00", value: "10:00:00" },
      { label: "12:00", value: "12:00:00" },
      { label: "14:00", value: "14:00:00" },
      { label: "16:00", value: "16:00:00" },
      { label: "18:00", value: "18:00:00" },
      { label: "20:00", value: "20:00:00" }
    ];
    const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"));
    const minutes = ["00", "15", "30", "45"];
    const hour = computed({
      get() {
        const [h = "14"] = String(props.modelValue || "14:00:00").split(":");
        return h.padStart(2, "0");
      },
      set(value) {
        emit("update:modelValue", `${value}:${minute.value}:00`);
      }
    });
    const minute = computed({
      get() {
        const parts = String(props.modelValue || "14:00:00").split(":");
        const m = Number(parts[1] || 0);
        const snapped = Math.round(m / 15) * 15;
        return String(snapped === 60 ? 45 : snapped).padStart(2, "0");
      },
      set(value) {
        emit("update:modelValue", `${hour.value}:${value}:00`);
      }
    });
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-3" }, _attrs))}><div class="flex flex-wrap gap-2"><!--[-->`);
      ssrRenderList(PRESETS, (preset) => {
        _push(`<button type="button" class="${ssrRenderClass([
          __props.modelValue === preset.value ? "border-primary bg-primary text-primary-foreground" : "border-border/70 bg-background text-foreground hover:border-primary/40 hover:bg-primary/5",
          "rounded-full border px-3 py-1.5 text-xs font-bold transition"
        ])}">${ssrInterpolate(preset.label)}</button>`);
      });
      _push(`<!--]--></div><div class="grid grid-cols-2 gap-2"><label class="space-y-1"><span class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Heure</span><select class="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm font-semibold"><!--[-->`);
      ssrRenderList(unref(hours), (h) => {
        _push(`<option${ssrRenderAttr("value", h)}${ssrIncludeBooleanAttr(Array.isArray(unref(hour)) ? ssrLooseContain(unref(hour), h) : ssrLooseEqual(unref(hour), h)) ? " selected" : ""}>${ssrInterpolate(h)} h</option>`);
      });
      _push(`<!--]--></select></label><label class="space-y-1"><span class="text-[10px] font-black uppercase tracking-wider text-muted-foreground">Minutes</span><select class="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm font-semibold"><!--[-->`);
      ssrRenderList(minutes, (m) => {
        _push(`<option${ssrRenderAttr("value", m)}${ssrIncludeBooleanAttr(Array.isArray(unref(minute)) ? ssrLooseContain(unref(minute), m) : ssrLooseEqual(unref(minute), m)) ? " selected" : ""}>${ssrInterpolate(m)}</option>`);
      });
      _push(`<!--]--></select></label></div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/front/CompactTimeSelect.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=CompactTimeSelect-UfFi9Yw-.mjs.map
