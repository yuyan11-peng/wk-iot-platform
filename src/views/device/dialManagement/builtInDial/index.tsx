import { ref, reactive } from "vue";
import { ColumnProps } from "@/components/ProTable/interface";
import { ElMessage } from "element-plus";
import { getDictMsg } from "@/views/device/systemManagement/dataDictionary/request";
import { dictionaries } from "@/enums/dictionaries";
import { STATE } from "@/enums/const";
import dayjs from "dayjs";
import { checkNotChinese } from "@/utils/eleValidate";
export const title = ref("");
export const visible = ref(false);
export const screenNameList = ref();
export const classifyList = ref();

// 表格配置项
export const columns: ColumnProps[] = [
  { type: "index", label: "#", width: 80 },
  {
    prop: "previewImg",
    label: "预览图",
    // search: { el: "input", props: { filterable: true } }
    render: scoped => {
      return <el-image src={scoped.row.previewImg} style="width: 32px; height: 32px"></el-image>;
    }
  },
  {
    // 多级 prop
    prop: "dialName",
    label: "表盘名称",
    search: { el: "input", label: "关键词", key: "keyword", props: { placeholder: "请输入表盘名称/编码" } }
  },

  { prop: "dialCode", label: "表盘编码" },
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
  {
    label: "表盘分类",
    prop: "dialTypeName",
    render: scoped => {
      return <>{scoped.row.dialTypeName !== "" ? scoped.row.dialTypeName + "表盘" : ""}</>;
    }
  },
  {
    label: "表盘分类",
    prop: "dialTypeId",
    isShow: false,
    enum: () => {
      return getDictMsg({ dictCode: dictionaries.CLASSIFY_DIAL })
        .then(res => {
          classifyList.value = res;
          return classifyList.value;
        })
        .catch(err => ElMessage.error(err));
    },
    search: { el: "select", props: { filterable: true } },
    fieldNames: { label: "entryName", value: "id" }
  },
  {
    prop: "dialSize",
    label: "表盘大小",
    render: scoped => {
      return <>{scoped.row.dialSize + "kb"}</>;
    }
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
      props: { type: "datetimerange" }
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
      label: "预览图",
      prop: "previewImg",
      type: "upload",
      attrs: {
        // disabled: true,
        // width: "100%"
      }
    },
    {
      label: "表盘名称",
      prop: "dialName",
      type: "input",
      attrs: {
        clearable: true,
        placeholder: "请输入"
      }
    },
    {
      label: "表盘编码",
      prop: "dialCode",
      type: "input",
      attrs: {
        clearable: true,
        placeholder: "请输入"
      },
      disabled: (title: string) => title === "编辑"
    },
    {
      label: "表盘分类",
      prop: "dialTypeId",
      type: "select",
      attrs: {
        placeholder: "请选择"
      },
      option: []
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
      label: "表盘大小",
      prop: "dialSize",
      type: "input",
      attrs: {
        min: 0,
        controls: false,
        placeholder: "请输入数字"
      },
      slots: {
        append() {
          return <>Kb</>;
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
    previewImg: [
      {
        required: true,
        message: "请上传图片",
        trigger: "blur"
      }
    ],
    dialName: [
      {
        required: true,
        message: "请输入表盘名称",
        trigger: "blur"
      }
    ],
    dialCode: [
      {
        required: true,
        // message: "请输入表盘编码",
        trigger: "change",
        validator: checkNotChinese
      }
    ],
    dialTypeId: [
      {
        required: true,
        message: "请选择表盘分类",
        trigger: "blur"
      }
    ],
    screenId: [
      {
        required: true,
        message: "请选择设备分辨率",
        trigger: "blur"
      }
    ],
    dialSize: [
      { required: true, message: "表盘大小为必填项" },
      { pattern: /^\d{0,10}$/, message: "只能输入数字,并且最大长度为10" }
    ]
  }
});
