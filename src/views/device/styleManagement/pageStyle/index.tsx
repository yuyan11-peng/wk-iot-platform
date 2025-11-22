import { ref, reactive } from "vue";
import { ColumnProps } from "@/components/ProTable/interface";
import { ElMessage } from "element-plus";
import { getDictMsg } from "@/views/device/systemManagement/dataDictionary/request";
import { dictionaries } from "@/enums/dictionaries";
import dayjs from "dayjs";
import { STATE } from "@/enums/const";
import { checkNotChinese, checkFiveNumber } from "@/utils/eleValidate";

export const title = ref<string>("");
export const visible = ref(false);
export const screenId = ref<number | undefined>();
export const pageId = ref<number | undefined>();
export const screenNameList = ref();
export const pageNameList = ref();

// 表格配置项
export const columns: ColumnProps[] = [
  { type: "index", label: "#", width: 80 },
  {
    prop: "previewImg",
    label: "预览图",
    render: scoped => {
      return <el-image src={scoped.row.previewImg} style="width: 32px; height: 32px"></el-image>;
    }
  },
  {
    prop: "styleName",
    label: "样式名称",
    search: { el: "input", label: "关键词", key: "keyword", props: { placeholder: "请输入样式名称/编码" } }
  },

  { prop: "styleCode", label: "样式编码" },
  {
    prop: "pageTypeName",
    label: "样式分类"
  },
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
  {
    prop: "pageSize",
    label: "样式大小",
    render: scoped => {
      return <>{scoped.row.pageSize + "Mb"}</>;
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
        // width: "100%"
      }
    },
    {
      label: "样式名称(内部)",
      prop: "styleName",
      type: "input",
      attrs: {
        clearable: true,
        placeholder: "请输入"
      }
    },
    {
      label: "样式编码",
      prop: "styleCode",
      type: "input",
      attrs: {
        clearable: true,
        placeholder: "请输入"
      },
      disabled: (title: string) => title === "编辑"
    },
    {
      label: "样式大小",
      prop: "pageSize",
      type: "input",
      attrs: {
        min: 0,
        placeholder: "请输入数字"
      },
      slots: {
        append() {
          return <>Mb</>;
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
      option: [],
      events: {
        onChange(e: number) {
          if (e) {
            screenId.value = e;
          }
        }
      }
    },
    {
      label: "样式分类",
      prop: "pageTypeId",
      type: "select",
      attrs: {
        placeholder: "请选择"
      },
      option: []
    },
    {
      label: "所属页面",
      prop: "pageId",
      type: "select",
      attrs: { placeholder: "请选择" },
      disabled: (title: string) => title === "编辑",
      option: [],
      events: {
        onChange(e: number) {
          if (e) {
            pageId.value = e;
          }
        }
      }
    },
    {
      label: "关联样式",
      prop: "relStyleId",
      type: "select",
      attrs: { placeholder: "请选择" },
      option: [],
      hidden: true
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
    styleName: [
      {
        required: true,
        message: "请输入样式名称",
        trigger: "blur"
      }
    ],
    pageTypeId: [
      {
        required: true,
        message: "请输入样式分类",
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
    styleCode: [
      {
        required: true,
        // message: "请输入样式编码",
        trigger: "change",
        validator: checkNotChinese
      }
    ],
    screenId: [
      {
        required: true,
        message: "请选择设备分辨率",
        trigger: "blur"
      }
    ],
    pageSize: [
      {
        required: true,
        // message: "请输入样式大小",
        trigger: "change",
        validator: checkFiveNumber
      }
    ]
  }
});
