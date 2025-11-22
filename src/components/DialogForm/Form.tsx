import { defineComponent, ref } from "vue";
import { ElForm } from "element-plus";
import FormElement from "./FormElement";
import type { FormContext } from "element-plus";
import type { PropType } from "vue";

const FormModule = defineComponent({
  name: "FormModule",
  props: {
    formConfig: {
      type: Object as PropType<TForm.FormConfig>,
      required: true
    },
    formData: Object as PropType<TForm.Ordinary>,
    disabledTag: String
  },
  setup(props, { expose }) {
    const formConfig = ref(props.formConfig);
    const formData = ref<TForm.Ordinary>(props.formData || {});
    const formRef = ref<FormContext>();

    expose({
      resetFields() {
        formRef.value?.resetFields();
      },
      validate(cb: (...args: any[]) => unknown) {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-expect-error
        formRef.value?.validate(cb);
      },
      getFormData() {
        return { ...formData.value };
      },
      updateFormData(_formdata: TForm.Ordinary) {
        formData.value = _formdata;
      }
    });

    return () => {
      return (
        <ElForm ref={formRef} model={formData} rules={formConfig.value.rules} labelWidth={140}>
          {formConfig.value.formItemConfig.map(itemConfig => {
            if (itemConfig.hidden) {
              return <template key={itemConfig.prop}></template>;
            }
            return (
              <FormElement
                key={itemConfig.prop}
                disabled-tag={props.disabledTag}
                itemConfig={itemConfig}
                modelValue={formData.value[itemConfig.prop] as string}
                onUpdate:modelValue={e => (formData.value[itemConfig.prop] = e)}
                onUpdate:chosedLabel={e => (itemConfig.itemLabel = e)}
              ></FormElement>
            );
          })}
        </ElForm>
      );
    };
  }
});

export default FormModule;
