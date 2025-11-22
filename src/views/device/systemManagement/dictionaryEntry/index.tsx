import { ref, reactive } from "vue";
import { ColumnProps } from "@/components/ProTable/interface";
import { STATE } from "@/enums/const";
import dayjs from "dayjs";
import { getDataDictionaryList } from "@/api/modules/page";
import { checkNotChinese } from "@/utils/eleValidate";
import SrollSelect from "@/components/SrollSelect/index.vue";

export const title = ref<string>("");
export const visible = ref(false);
// 表格配置项
export const columns: ColumnProps[] = [
  { type: "index", label: "#", width: 80 },
  {
    prop: "entryName",
    label: "字典条目",
    search: { el: "input", label: "关键词", key: "keyword", props: { placeholder: "请输入字典条目" } }
  },
  {
    prop: "entryCode",
    label: "条目编码"
  },
  {
    prop: "dictName",
    label: "所属字典"
  },
  {
    prop: "dictId",
    label: "所属字典",
    isShow: false,
    search: {
      render: ({ searchParam }) => (
        <>
          <SrollSelect
            vModel_trim={searchParam.dictId}
            api={getDataDictionaryList}
            fieldNames={{ label: "dictName", value: "id" }}
          ></SrollSelect>
        </>
      )
    }
  },
  { prop: "descInfo", label: "备注" },
  {
    prop: "isShow",
    label: "状态",
    enum: STATE
  },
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
  { prop: "operation", label: "操作", fixed: "right", width: 200 }
];

// 弹窗中的配置
export const formConfig = reactive({
  formItemConfig: [
    {
      label: "条目名称",
      prop: "entryName",
      type: "input",
      attrs: {
        // disabled: true,
        // width: "100%"
        placeholder: "请输入",
        clearable: true
      }
    },
    {
      label: "条目编码",
      prop: "entryCode",
      type: "input",
      attrs: {
        placeholder: "请输入"
      },
      disabled: (title: string) => title === "编辑"
    },
    {
      label: "所属字典",
      prop: "dictId",
      type: "sroll-select",
      attrs: {
        placeholder: "请选择",
        filterable: true
      },
      api: getDataDictionaryList,
      fieldNames: { label: "dictName", value: "id" },
      itemLabel: undefined
      // disabled: (title: string) => title === "编辑"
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
    entryName: [
      {
        required: true,
        message: "请输入条目名称",
        trigger: "blur"
      }
    ],
    entryCode: [
      {
        required: true,
        // message: "请输入条目编码",
        trigger: "change",
        validator: checkNotChinese
      }
    ],
    dictId: [
      {
        required: true,
        message: "请选择所属字典",
        trigger: "blur"
      }
    ]
  }
});
