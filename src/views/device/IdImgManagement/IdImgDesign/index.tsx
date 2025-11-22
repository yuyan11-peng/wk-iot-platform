import { ref, reactive } from "vue";
import { ColumnProps } from "@/components/ProTable/interface";
import { ElMessage } from "element-plus";
import { getDictMsg } from "@/views/device/systemManagement/dataDictionary/request";
import { dictionaries } from "@/enums/dictionaries";
import { STATE } from "@/enums/const";
import dayjs from "dayjs";
import { checkThreeNumber } from "@/utils/eleValidate";

export const screenNameList = ref();
export const functionNameList = ref();
export const title = ref<string>("");
export const functionKeyCode = ref<string>();

export const visible = ref(false);
// 表格配置项
export const columns: ColumnProps[] = [
  { type: "index", label: "#", width: 80 },

  {
    prop: "idImg",
    label: "ID图",
    // search: { el: "input", props: { filterable: true } }
    render: scoped => {
      return <el-image src={scoped.row.idImg} style="width: 32px; height: 32px"></el-image>;
    }
  },
  {
    prop: "screenName",
    label: "设备分辨率"
  },
  {
    prop: "screenId",
    label: "设备分辨率",
    isShow: false,
    enum: () => {
      return getDictMsg({ dictCode: dictionaries.RESOLUTION })
        .then(res => {
          screenNameList.value = res;
          return screenNameList.value;
        })
        .catch(err => ElMessage.error(err));
    },
    search: { el: "select", props: { filterable: true } },
    fieldNames: { label: "entryName", value: "id" }
  },
  // {
  //   prop: "circleAngle",
  //   label: "圆角度"
  // },
  {
    prop: "functionKeyName",
    label: "功能键"
  },
  {
    prop: "entryId",
    label: "功能键",
    isShow: false,
    enum: () => {
      return getDictMsg({ dictCode: dictionaries.FUNCTION_KEYS })
        .then(res => {
          functionNameList.value = res;
          return functionNameList.value;
        })
        .catch(err => ElMessage.error(err));
    },
    search: { el: "select", props: { filterable: true } },
    fieldNames: { label: "entryName", value: "id" }
  },

  { prop: "descInfo", label: "备注" },
  {
    prop: "isShow",
    label: "状态",
    enum: STATE,
    search: { el: "select", props: { filterable: true } }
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
  { prop: "operation", label: "操作", fixed: "right", width: 230 }
];

// 弹窗中的配置
export const formConfig = reactive<any>({
  formItemConfig: [
    {
      label: "ID图",
      prop: "idImg",
      type: "upload",
      attrs: {}
      // disabled: (title: string) => title == "查看"
    },
    {
      label: "设备分辨率",
      prop: "screenId",
      type: "select",
      attrs: {
        placeholder: "请选择"
      },
      disabled: (title: string) => title === "编辑",
      option: []
    },
    {
      label: "圆角度",
      prop: "circleAngle",
      type: "input-number",
      attrs: {
        min: 0,
        controls: false,
        placeholder: "请输入数字"
      }
    },
    {
      label: "功能键",
      prop: "functionKeyId",
      type: "select",
      attrs: {
        filterable: true,
        clearable: true,
        placeholder: "请选择"
      },
      disabled: (title: string) => title === "编辑",
      option: [],
      events: {
        onChange(e: number) {
          if (e) {
            functionKeyCode.value = functionNameList.value.data.find((item: any) => item.id == e).entryCode;
          }
        }
      }
    },
    {
      label: "备注",
      prop: "descInfo",
      type: "input",
      attrs: {
        type: "textarea",
        placeholder: "请输入描述...",
        maxlength: 200
      }
    }
  ],
  rules: {
    idImg: [
      {
        required: true,
        message: "请上传图片",
        trigger: "blur"
      }
    ],
    screenId: [
      {
        required: true,
        message: "请设备分辨率",
        trigger: "blur"
      }
    ],
    functionId: [
      {
        required: true,
        message: "请选择功能键",
        trigger: "blur"
      }
    ],

    circleAngle: [
      {
        required: true,
        validator: checkThreeNumber,
        trigger: "change"
      }
    ]
  }
});
