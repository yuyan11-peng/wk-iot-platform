import { ref, reactive } from "vue";
import { ColumnProps } from "@/components/ProTable/interface";
import { ElMessage } from "element-plus";
import { getDictMsg } from "@/views/device/systemManagement/dataDictionary/request";
import { getChipManufacturerList } from "../chipManufacturer/request";
import { dictionaries } from "@/enums/dictionaries";
import dayjs from "dayjs";
import { STATE } from "@/enums/const";
import { checkNotChinese } from "@/utils/eleValidate";
import { ChipType } from "./type";

export const title = ref("");
export const visible = ref(false);
export const formData = ref<Partial<ChipType.ResList>>();
export const screenNames = ref<string | undefined>();
export const manufacturersName = ref<string | undefined>("");
export const screenNameList = ref();
export const typeNameList = ref();

// 表格配置项
export const columns: ColumnProps[] = [
  { type: "index", label: "#", width: 80 },
  {
    prop: "chipModelName",
    label: "芯片型号",
    search: { el: "input", label: "关键词", key: "keyword", props: { placeholder: "请输入芯片型号" } }
  },
  {
    prop: "screenNames",
    label: "设备分辨率"
  },
  {
    prop: "manufacturersId",
    label: "所属厂商",
    isShow: false,
    enum: () => {
      return getChipManufacturerList()
        .then(res => {
          typeNameList.value = res.data;
          return typeNameList.value;
        })
        .catch(err => ElMessage.error(err));
    },
    search: { el: "select", props: { filterable: true } },
    fieldNames: { label: "manufacturersName", value: "id" }
  },
  {
    prop: "screenId",
    label: "设备分辨率",
    enum: () => {
      return getDictMsg({ dictCode: dictionaries.RESOLUTION })
        .then(res => {
          screenNameList.value = res;
          return screenNameList.value;
        })
        .catch(err => ElMessage.error(err));
    },
    search: { el: "select", props: { filterable: true } },
    fieldNames: { label: "entryName", value: "id" },
    isShow: false
  },
  {
    prop: "memory",
    label: "Flash内存",
    render: scope => {
      return <>{scope.row.memory + "Kb"}</>;
    }
  },
  {
    prop: "manufacturersName",
    label: "所属厂商"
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
      span: 1,
      label: "时间",
      props: { type: "datetimerange", valueFormat: "YYYY-MM-DD HH:mm:ss" }
    },
    render: scoped => {
      return <>{dayjs.unix(+scoped.row.updateTime).format("YYYY-MM-DD HH:mm:ss")}</>;
    }
  },
  { prop: "operation", label: "操作", fixed: "right", width: 270 }
];

// 弹窗中的配置
export const formConfig = reactive<any>({
  formItemConfig: [
    {
      label: "芯片型号",
      prop: "chipModelName",
      type: "input",
      attrs: {
        clearable: true,
        placeholder: "请输入"
      },
      disabled: (title: string) => title === "编辑"
    },
    {
      label: "设备分辨率",
      prop: "screenIds",
      type: "select",
      attrs: {
        clearable: true,
        placeholder: "请选择",
        multiple: true
      },
      option: [{ label: "310*360", value: [360] }]
    },
    {
      label: "Flash内存", //上万就报错
      prop: "memory",
      type: "input",
      attrs: {
        placeholder: "请输入数字",
        min: 0
      },
      slots: {
        append() {
          return <>Kb</>;
        }
      },
      disabled: (title: string) => title == "编辑"
    },
    {
      label: "所属厂商",
      prop: "manufacturersId",
      type: "select",
      attrs: {
        placeholder: "请输入",
        clearable: true,
        filterable: true
      },
      option: [],
      disabled: (title: string) => title === "编辑"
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
    chipModelName: [
      {
        required: true,
        // message: "请输入芯片型号",
        trigger: "change",
        validator: checkNotChinese
      }
    ],
    screenIds: [
      {
        required: true,
        message: "请选择设备分辨率",
        trigger: "blur"
      }
    ],
    manufacturersId: [
      {
        required: true,
        message: "请选择所属厂商",
        trigger: "blur"
      }
    ],
    memory: [
      { required: true, message: "Flash内存为必填项" },
      { max: 10, message: "最大10位" },
      { pattern: /^\d+$/, message: "只能输入数字" }
    ]
  }
});
