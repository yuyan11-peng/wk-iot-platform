import { ref, reactive } from "vue";
import { ColumnProps } from "@/components/ProTable/interface";
import { ElMessage } from "element-plus";
import { getDictMsg } from "@/views/device/systemManagement/dataDictionary/request";
import { dictionaries } from "@/enums/dictionaries";
import { STATE } from "@/enums/const";
import dayjs from "dayjs";
import { checkNotChinese } from "@/utils/eleValidate";
import { TypeStyle } from "./type";

export const title = ref<string>("");
export const visible = ref(false);
export const screenNameList = ref();
export const pageNameList = ref();

// 表格配置项
export const columns: ColumnProps<TypeStyle.ResList>[] = [
  { type: "index", label: "#", width: 80 },
  {
    prop: "previewImg",
    label: "预览图",
    render: scoped => {
      return <el-image src={scoped.row.previewImg} style="width: 32px; height: 32px"></el-image>;
    }
  },
  {
    prop: "typeName",
    label: "风格名称",
    search: { el: "input", label: "关键词", key: "keyword", props: { placeholder: "请输入风格名称/编码" } }
  },

  { prop: "typeCode", label: "风格编码" },
  { prop: "typeDesc", label: "风格分类" },
  {
    prop: "pageName",
    label: "所属页面"
  },
  {
    prop: "entryId",
    label: "所属页面",
    isShow: false,
    enum: () => {
      return getDictMsg({ dictCode: dictionaries.PAGE_TYPE })
        .then(res => {
          pageNameList.value = res;
          return pageNameList.value;
        })
        .catch(err => ElMessage.error(err));
    },
    search: { el: "select", props: { filterable: true } },
    fieldNames: { label: "entryName", value: "id" }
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
  { prop: "operation", label: "操作", fixed: "right", width: 230 }
];

// 弹窗中的配置
export const formConfig = reactive({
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
      label: "风格名称",
      prop: "typeName",
      type: "input",
      attrs: {
        clearable: true,
        placeholder: "请输入"
      }
    },
    {
      label: "风格编码",
      prop: "typeCode",
      type: "input",
      attrs: {
        clearable: true,
        placeholder: "请输入"
      },
      disabled: (title: string) => title === "编辑"
    },
    {
      label: "风格大小",
      prop: "styleSize",
      type: "input",
      attrs: {
        // type: "number",
        placeholder: "请输入数字",
        min: 0
      },
      slots: {
        append() {
          return <>Kb</>;
        }
      }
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
      label: "风格分类",
      prop: "typeId",
      type: "select",
      attrs: {
        clearable: true,
        placeholder: "请选择",
        width: "100%"
      },
      option: []
    },
    {
      label: "所属页面",
      prop: "pageId",
      type: "select",
      attrs: { placeholder: "请选择" },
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
    previewImg: [
      {
        required: true,
        message: "请上传图片",
        trigger: "blur"
      }
    ],
    typeName: [
      {
        required: true,
        message: "请输入风格名称",
        trigger: "blur"
      }
    ],
    typeCode: [
      {
        required: true,
        // message: "请输入风格编码",
        trigger: "change",
        validator: checkNotChinese
      }
    ],
    typeId: [
      {
        required: true,
        message: "请输入风格分类",
        trigger: "blur"
      }
    ],
    pageId: [
      {
        required: true,
        message: "选择所属页面",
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
    styleSize: [
      { required: true, message: "风格大小为必填项" },
      { max: 10, message: "最大10位" },
      { pattern: /^\d+$/, message: "只能输入数字" }
    ]
  }
});
