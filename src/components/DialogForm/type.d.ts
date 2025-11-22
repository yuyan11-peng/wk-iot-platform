import type { VNode, RendererNode, RendererElement, Ref } from "vue";
import type { FormRules } from "element-plus";

declare namespace TForm {
  /** 普通对象 */
  type Ordinary = { [key: string]: unknown };
  /** render 函数 */
  type Render = <T>(itemConfig: Ref<FormItemConfig>, data: Ref<T>) => VueNode | VueNode[];
  /** 事件对象 */
  type Events = { [key: `onChange`]: (...args: unknown[]) => unknown };
  /** 插槽对象 */
  type Slots = { [key: string]: VueNode | VueNode[] | Render };
  /** 动态禁用 */
  type Disabled = <T extends string>(data: T) => boolean;
  /** 请求数据 */
  type Request = <T>(itemConfig: FormItemConfig, data: Ref<T>) => Promise<unknown>;
  /** Vue vnode 类型 */
  type VueNode = VNode<RendererNode, RendererElement, { [key: string]: any }>;
  /** label 类型 */
  type Label = string | LabelConfig;
  /** OptionsConfig */
  type OptionConfig = Option[] | DynamicOption;
  /** form item config */
  type FormItemConfig = DynamicItemConfig | RenderItemConfig | SelectItemConfig;
  /** 表单组 */
  type FormGroup = Group[];
  /** 弹窗配置 */
  type DialogConfig = FormConfig;
  type Header = (title?: string) => JSX.Element;
  type Footer = (cache: () => void, submit: () => void) => JSX.Element;

  /** label 配置 */
  interface LabelConfig {
    /** label 内容 */
    content: string;
    /** label 是否需要 tips */
    tips: string | VueNode | (() => VueNode);
  }

  /** 公用 item 配置项 */
  interface ItemConfig {
    /** prop 必须, 指定表单字段 */
    prop: string;
    /** label 非必须, 可能不展示 label */
    label?: Label;
    /** 是否隐藏当前项 */
    hidden?: boolean | ((itemConfig: FormItemConfig, data: Ordinary) => boolean);
    /** 请求初始数据 */
    request?: Request;
  }

  /** 依赖配置创建的 item 项 */
  interface DynamicItemConfig extends ItemConfig {
    /** 组件类型 */
    type: string;
    /** 是否有 自定义占位块 */
    custom_place?: string | VueNode | Render;
    /** 是否禁用 */
    disabled?: boolean | Disabled;
    /** 透传属性 */
    attrs?: Ordinary;
    /** 事件侦听 */
    events?: Events;
    option?: Option[];
    /** 插槽 */
    slots?: Slots;
    /** 表单元素后面的 tips 提示 */
    tips?: string | (() => VueNode);
    api?: Promise;
    initParam?: Object; //滚动下拉框默认携带参数
    fieldNames?: { label: string; value: string }; // 滚动下拉框的label\value
    keyword?: string; //滚动下拉框查询参数
    itemLabel?: string; //滚动下拉框提交的label
  }

  /** 依赖 render 动态创建的表单项 */
  interface RenderItemConfig extends ItemConfig {
    /** render 动态创建 */
    render: VueNode | Render;
  }

  /** 配置 option */
  interface DynamicOption {
    // option 数据
    data: Option[];
    // 更新 option 数据
    request(config: Ref<SelectItemConfig>): Promise<unknown>;
  }

  /** select 选项 */
  interface SelectItemConfig extends DynamicItemConfig {
    /** type 为 select */
    type: "select";
    /** option 数据 */
    option: OptionConfig;
    itemLabel?: string;
  }

  /** option 对象 */
  interface Option {
    label: string;
    value: unknown;
  }

  /** 表单配置 */
  interface FormConfig {
    formItemConfig: FormItemConfig[];
    rules: FormRules;
  }

  /** 表单暴露的方法 */
  interface FormExpose {
    resetFields(): void;
    validate(cb: (...args: any[]) => unknown): void;
    getFormData(): Ordinary;
    updateFormData(formData: Ordinary): void;
  }

  /** 弹窗暴露的方法 */
  interface DialogFormExpose {
    updateConfig(prop: string, config: Partial<TForm.FormItemConfig>, merge?: boolean): void;
    getConfig(prop: string): TForm.FormItemConfig;
    getLabel(prop: string): string | undefined;
    getDictMsgList(prop: string, id: string, name: string, value: number | string): void;
  }

  /** 表单组 */
  interface Group {
    title: string;
    formConfig: FormConfig;
  }
}

export = TForm;
export as namespace TForm;
