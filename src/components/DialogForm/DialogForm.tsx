import { defineComponent, ref, toRefs } from "vue";
import { ElDialog, ElButton, ElMessage } from "element-plus";
import Form from "@/components/DialogForm/Form";
import type { PropType } from "vue";
import TForm from "./type";
import { getDictMsg } from "@/views/device/systemManagement/dataDictionary/request";
import { filterData } from "@/utils/index";

const DialogForm = defineComponent({
  name: "DialogForm",
  props: {
    modelValue: {
      type: Boolean,
      required: true
    },
    formConfig: {
      type: Object as PropType<TForm.DialogConfig>,
      required: true
    },
    formData: Object,
    header: Function as PropType<TForm.Header>,
    footer: Function as PropType<TForm.Header>,
    title: String,
    fullscreen: Boolean,
    draggable: Boolean,
    width: [String, Number]
  },
  emits: ["update:modelValue", "confirm"],
  setup(props, { emit, expose }) {
    const { formConfig } = toRefs(props);
    // const { formData } = toRefs(props);
    const formRef = ref<TForm.FormExpose>();

    function open() {
      formRef.value?.updateFormData(props.formData || {});
    }
    function cache() {
      formRef.value?.resetFields();
      emit("update:modelValue", false);
    }

    function submit() {
      formRef.value?.validate((ok, fields) => {
        if (ok) {
          emit("confirm", formRef.value?.getFormData());
          return cache();
        }
        console.log("error submit!", fields);
        ElMessage.error("请完善表单信息！");
      });
    }

    function assign<T>(obj: TForm.Ordinary, ...args: TForm.Ordinary[]): T {
      for (let i = 0; i < args.length; i++) {
        const curr = args[i];
        const _names = Object.getOwnPropertyNames(curr);

        for (let j = 0; j < _names.length; j++) {
          if (typeof curr[_names[j]] === "undefined" && typeof obj[_names[j]] !== "undefined") {
            continue;
          }
          if (curr[_names[j]] && obj[_names[j]] && typeof curr[_names[j]] === "object" && typeof obj[_names[j]] === "object") {
            obj[_names[j]] = assign(obj[_names[j]] as TForm.Ordinary, curr[_names[j]] as TForm.Ordinary);
            continue;
          }

          obj[_names[j]] = curr[_names[j]];
        }
      }

      return obj as T;
    }

    function updateConfig(prop: string, config: Partial<TForm.FormItemConfig>, merge = true) {
      const items = formConfig.value.formItemConfig;
      for (let i = 0; i < items.length; i++) {
        if (items[i].prop === prop) {
          items[i] = merge ? assign({}, items[i] as any, config) : (config as TForm.FormItemConfig);
        }
      }

      formConfig.value.formItemConfig = [...items];
    }
    function getConfig(prop: string) {
      const items = formConfig.value.formItemConfig;
      for (let i = 0; i < items.length; i++) {
        if (items[i].prop === prop) {
          return items[i];
        }
      }
    }

    function getLabel(prop: string) {
      const config = getConfig(prop);

      const formData = formRef.value?.getFormData();
      if (formData && (config as TForm.SelectItemConfig).option) {
        const { option } = config as TForm.SelectItemConfig;
        if (typeof formData[prop] === "object") {
          const item = (Array.isArray(option) ? option : option.data)
            .filter((item: any) => (formData[prop] as any).includes(item.value))
            .map((j: any) => j.label)
            .join();
          return item;
        } else {
          const item = (Array.isArray(option) ? option : option.data).find(item => item.value === formData[prop]);
          return item && item.label;
        }
      } else if (formData && (config as TForm.SelectItemConfig).itemLabel) {
        return config?.itemLabel;
      }
      console.warn(`config is not a select config. ${config}`);
      // return undefined;
    }

    //下拉框数据根据字典数据接口
    async function getDictMsgList(api: string, id: string, name: string, value: string | number) {
      const { data } = (await getDictMsg({ dictCode: api })) as any;
      const list = filterData(data as any, name, value);
      if (!list.length) return [];
      return updateConfig(id, { option: list });
    }

    expose({
      updateConfig,
      getConfig,
      getLabel,
      getDictMsgList
    });

    return () => {
      return (
        <ElDialog
          modelValue={props.modelValue}
          onUpdate:modelValue={e => emit("update:modelValue", e)}
          title={props.title}
          width={props.width || "50%"}
          fullscreen={props.fullscreen}
          draggable={props.draggable}
          appendToBody={true}
          onClose={cache}
          onOpen={open}
        >
          {{
            header() {
              if (props.header) {
                return props.header(props.title);
              }

              return props.title;
            },
            default() {
              return (
                <Form
                  ref={formRef}
                  formConfig={formConfig.value}
                  formData={props.formData}
                  disabled-tag={props.title}
                  disabled={props.title == "查看"}
                />
              );
            },
            footer() {
              if (props.footer) {
                return props.footer();
              }

              return (
                <div v-show={props.title !== "查看"} style={{ textAlign: "end" }}>
                  <ElButton onClick={cache}>取消</ElButton>
                  <ElButton type="primary" onClick={submit}>
                    提交
                  </ElButton>
                </div>
              );
            }
          }}
        </ElDialog>
      );
    };
  }
});

export default DialogForm;
