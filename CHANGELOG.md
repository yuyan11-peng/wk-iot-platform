## DialogForm

## Dialog Form Expose

```ts
const dialogFormRef = ref<TForm.DialogFormExpose>()

// 根据 prop 更新配置
dialogFormRef.value.updateConfig(prop, config);
// 根据 prop 获取配置
dialogFormRef.value.getConfig(prop);
//根据prop 获取下拉框被选择的label
dialogFormRef.value.getLabel(prop);
dialogFormRef.value.getDictMsgList(api, id, name, value );

// @confirm 提交事件
<DialogForm ref="dialogFormRef" @confirm="confirm">
```

## 后置 tips

```ts
const formConfig: TForm.FormConfig = {
  formItemConfig: [
    {
      label: {
        content: "动态渲染",
        tips: "这是一个动态渲染的表单项"
      },
      tips: "这时后置 tips",
      prop: "render",
      type: "input",
      disabled: (title: string) => title === "编辑"
    }
  ],
  rules: {}
};
```

## 透传属性与事件

```ts
const formConfig: TForm.FormConfig = {
  formItemConfig: [
    {
      label: "名称",
      prop: "name",
      type: "input",
      attrs: {
        placeholder: "请输入"
      },
      events: {
        onChange(e) {
          console.log(e);
        }
      }
    }
  ],
  rules: {}
};
```
