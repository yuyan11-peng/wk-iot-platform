import { ref, reactive } from "vue";
import { ColumnProps } from "@/components/ProTable/interface";
import dayjs from "dayjs";
import { checkNotChinese } from "@/utils/eleValidate";

export const title = ref<string>("");
export const visible = ref(false);
// 表格配置项
export const columns: ColumnProps[] = [
  { type: "index", label: "#", width: 80 },

  {
    prop: "dictName",
    label: "字典名称",
    search: { el: "input", label: "字典名称", key: "keyword", props: { placeholder: "请输入字典名称" } }
  },
  {
    prop: "dictCode",
    label: "字典编码"
  },
  { prop: "descInfo", label: "备注" },
  {
    prop: "updateTime",
    label: "更新时间",
    width: 180,
    sortable: true,
    search: {
      el: "date-picker",
      label: "时间",
      span: 1,
      props: { type: "datetimerange", valueFormat: "YYYY-MM-DD HH:mm:ss" }
    },
    render: scoped => {
      return <>{dayjs.unix(+scoped.row.updateTime).format("YYYY-MM-DD HH:mm:ss")}</>;
    }
  },
  { prop: "operation", label: "操作", fixed: "right", width: 150 }
];

// 弹窗中的配置
export const formConfig = reactive({
  formItemConfig: [
    {
      label: "字典名称",
      prop: "dictName",
      type: "input",
      attrs: {
        // disabled: true,
        // width: "100%"
        placeholder: "请输入",
        clearable: true
      }
    },
    {
      label: "字典编码",
      prop: "dictCode",
      type: "input",
      attrs: {
        placeholder: "请输入"
      },
      disabled: (title: string) => title === "编辑"
    },

    {
      label: "备注",
      prop: "descInfo",
      type: "input",
      attrs: {
        type: "textarea",
        placeholder: "请输入",
        maxlength: 200
      }
    }
  ],
  rules: {
    dictName: [
      {
        required: true,
        message: "请输入字典名称",
        trigger: "blur"
      }
    ],
    dictCode: [
      {
        required: true,
        // message: "请输入字典编码",
        trigger: "change",
        validator: checkNotChinese
      }
    ]
  }
});
