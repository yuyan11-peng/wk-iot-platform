import { defineComponent, toRefs, resolveComponent, h, onMounted, nextTick } from "vue";
import { ElFormItem, ElTooltip, ElIcon, ElRadio, ElCheckbox } from "element-plus";
import { QuestionFilled, Plus } from "@element-plus/icons-vue";
import UploadImg from "@/components/Upload/Img.vue";
import style from "./FormElement.module.css";
import type { PropType, Ref, ConcreteComponent } from "vue";
import ScrollSelect from "@/components/SrollSelect/index.vue";

const FormElement = defineComponent({
  name: "FormElement",
  props: {
    modelValue: {
      type: [String, Number, Boolean, Object]
    },
    itemConfig: {
      type: Object as PropType<TForm.FormItemConfig>,
      required: true
    },
    disabledTag: String,
    chosedLabel: String
  },
  emits: ["update:modelValue", "update:chosedLabel"],
  setup(props, { emit }) {
    const { itemConfig, modelValue } = toRefs(props);
    onMounted(() => {
      if (itemConfig.value.request) {
        itemConfig.value.request(itemConfig.value, modelValue).then(response => {
          if (response) emit("update:modelValue", response);
        });
      }
    });

    return () => {
      const { prop, label } = itemConfig.value;
      const _label = typeof label === "string" ? label : label?.content;

      if (label === undefined) {
        return <div class={style["form-item"]}>{defaultSlots()}</div>;
      }

      function defaultSlots() {
        if (isRenderConfig(itemConfig.value)) {
          return render(itemConfig as Ref<TForm.RenderItemConfig>, modelValue);
        }

        const { tips } = itemConfig.value;

        const slots = {} as Record<string, TForm.Render>;
        if (isSelectConfig(itemConfig.value)) {
          const { option } = itemConfig.value;
          const { data, request } = Array.isArray(option) ? { data: option, request: undefined } : option;

          if (request && data.length === 0) {
            request(itemConfig as Ref<TForm.SelectItemConfig>).then(response => {
              (itemConfig.value as TForm.SelectItemConfig).option = response as TForm.Option[];
            });
          }

          slots["default"] = () => {
            return data.map(option => {
              return h(resolveComponent("el-option"), { key: option.label, label: option.label, value: option.value });
            });
          };
        }
        // 单选框
        if (isRadioConfig(itemConfig.value)) {
          const { option } = itemConfig.value;
          const { data } = Array.isArray(option) ? { data: option } : option;
          slots["default"] = () => {
            return data.map((option: any) => {
              return (
                <>
                  <ElRadio label={option.value}>{option.label}</ElRadio>
                </>
              );
            });
          };
        }
        // 多选框
        if (isCheckConfig(itemConfig.value)) {
          const { option } = itemConfig.value;
          const { data } = Array.isArray(option) ? { data: option } : option;
          slots["default"] = () => {
            return data.map((item: any) => {
              return (
                <>
                  <ElCheckbox label={item.value}>{item.label}</ElCheckbox>
                </>
              );
            });
          };
        }

        if (tips === undefined)
          return createVNode(itemConfig as Ref<TForm.DynamicItemConfig>, modelValue, slots, emit, props.disabledTag);

        return (
          <div class={style["form-item-content"]}>
            {createVNode(itemConfig as Ref<TForm.DynamicItemConfig>, modelValue, slots, emit, props.disabledTag)}
            <span class={style["form-item-suffix"]}>{createTips(tips)}</span>
          </div>
        );
      }

      return (
        <ElFormItem prop={prop} label={_label}>
          {{ label: createLabel(label), default: defaultSlots }}
        </ElFormItem>
      );
    };
  }
});

function createLabel(label: TForm.Label) {
  return (val: { label: string }) => {
    const _label = typeof label === "string" ? { content: label, tips: null } : label;

    if (_label.tips === null) return _label.content;

    return (
      <span class={style.label}>
        <span>{val.label}</span> {createTips(_label.tips)}
      </span>
    );
  };
}

function createTips(tips: TForm.LabelConfig["tips"]) {
  if (typeof tips !== "string") {
    return typeof tips === "function" ? tips() : tips;
  }

  return (
    <ElTooltip content={tips} raw-content placement="right">
      <ElIcon size="large">
        <QuestionFilled />
      </ElIcon>
    </ElTooltip>
  );
}

function createSlots(config: Ref<TForm.DynamicItemConfig>, modelValue: Ref<any>) {
  const slots = config.value.slots || {};
  const _slots = {} as Record<string, TForm.Render>;

  for (const key in slots) {
    const vNode = isRender(slots[key]) ? (slots[key] as TForm.Render)(config, modelValue) : (slots[key] as TForm.VueNode);
    _slots[key] = () => vNode;
  }

  return _slots;
}

function createVNode(
  config: Ref<TForm.DynamicItemConfig>,
  modelValue: Ref<any>,
  slots: Record<string, TForm.Render>,
  emit: (...args: any[]) => void,
  disabledTag?: string
) {
  const { type, custom_place, disabled, attrs = {}, events = {} } = config.value;

  if (type === "upload") return createUplaod(config, modelValue, emit);
  if (type === "sroll-select") return createSrollSelect(config, modelValue, emit, disabledTag);

  const vNode = h(
    resolveComponent(`el-${type}`) as ConcreteComponent,
    {
      modelValue: modelValue.value,
      "onUpdate:modelValue": (e: unknown) => emit("update:modelValue", e),
      ...attrs,
      ...events,
      disabled: typeof disabled === "function" ? disabled(disabledTag || "") : disabled,
      style: { width: "100%" }
    },
    { ...slots, ...createSlots(config as Ref<TForm.DynamicItemConfig>, modelValue) }
  );

  if (!custom_place) {
    return vNode;
  }

  let place: TForm.VueNode | TForm.VueNode[];
  if (typeof custom_place === "string") {
    place = <div class={style["custom-place"]}>{custom_place}</div>;
  } else {
    place = isRender(custom_place) ? custom_place(config, modelValue) : custom_place;
  }

  return (
    <div class={style["form-item-content"]}>
      {vNode} {place}
    </div>
  );
}

function createUplaod(config: Ref<TForm.DynamicItemConfig>, modelValue: Ref<any>, emit: (...args: any[]) => void) {
  return (
    <UploadImg
      image-url={modelValue.value}
      onUpdate:imageUrl={e => emit("update:modelValue", e)}
      disabled={config?._object?.disabledTag == "查看" ? true : false}
      {...config.value.attrs}
      fileSize={1}
    >
      {{
        empty() {
          return (
            <el-icon>
              <Plus />
            </el-icon>
          );
        },
        tip() {
          return "图片支持png，jpeg等格式，不超过1M ";
        }
      }}
    </UploadImg>
  );
}

function createSrollSelect(
  config: Ref<TForm.DynamicItemConfig>,
  modelValue: Ref<any>,
  emit: (...args: any[]) => void,
  disabledTag?: string
) {
  nextTick();
  return (
    <ScrollSelect
      modelValue={modelValue.value}
      onUpdate:modelValue={e => emit("update:modelValue", e)}
      onUpdate:chosedLabel={e => (config.value.itemLabel = e)}
      api={config.value.api}
      initParam={config.value.initParam}
      fieldNames={config.value.fieldNames}
      keyword={config.value.keyword}
      disabled={
        config.value.disabled && typeof config.value.disabled == "function" ? config.value.disabled(disabledTag || "") : false
      }
      {...config.value.attrs}
    ></ScrollSelect>
  );
}

function render(config: Ref<TForm.RenderItemConfig>, modelValue: Ref<any>) {
  return typeof config.value.render === "function" ? config.value.render(config, modelValue) : config.value.render;
}

export function isRenderConfig(data: unknown): data is TForm.RenderItemConfig {
  return !!(data as TForm.RenderItemConfig).render;
}

export function isSelectConfig(data: unknown): data is TForm.SelectItemConfig {
  return (data as TForm.SelectItemConfig).type === "select";
}

export function isRadioConfig(data: unknown): data is TForm.SelectItemConfig {
  return (data as any).type === "radio-group";
}

export function isCheckConfig(data: unknown): data is TForm.SelectItemConfig {
  return (data as any).type === "checkbox-group";
}

export function isSrollSelectConfig(data: unknown): data is TForm.SelectItemConfig {
  return (data as any).type === "sroll-select";
}

export function isRender(data: unknown): data is TForm.Render {
  return typeof data === "function";
}

export default FormElement;
