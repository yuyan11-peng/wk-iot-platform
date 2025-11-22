import { ref, reactive } from "vue";
import { ColumnProps } from "@/components/ProTable/interface";
import { ElMessage } from "element-plus";
import { getDictMsg } from "@/views/device/systemManagement/dataDictionary/request";
import { dictionaries } from "@/enums/dictionaries";
import dayjs from "dayjs";
import { STATE } from "@/enums/const";
import { checkNotChinese, checkFiveNumber } from "@/utils/eleValidate";

export const title = ref("");
export const fitiVisible = ref(false);
export const visible = ref(false);
export const typeNameList = ref();

// 表格配置项
export const columns: ColumnProps[] = [
  { type: "index", label: "#", width: 80 },
  {
    prop: "functionIcon",
    label: "icon",
    render: scoped => {
      return <el-image src={scoped.row.functionIcon} style="width: 32px; height: 32px"></el-image>;
    }
  },
  {
    prop: "functionName",
    label: "功能名称",
    search: { el: "input", key: "keyword", props: { placeholder: "请输入功能名称/编码" } }
  },
  {
    prop: "functionCode",
    label: "功能编码"
  },
  {
    prop: "attributeName",
    label: "功能属性"
  },
  {
    prop: "functionTypeName",
    label: "功能分类"
  },
  {
    prop: "entryId",
    label: "功能分类",
    isShow: false,
    enum: () => {
      return getDictMsg({ dictCode: dictionaries.FUNCTIONAL_CLASSIFICATION })
        .then(res => {
          typeNameList.value = res;
          return typeNameList.value;
        })
        .catch(err => ElMessage.error(err));
    },
    search: { el: "select", props: { filterable: true } },
    fieldNames: { label: "entryName", value: "id" }
  },
  { prop: "pageNames", label: "所属页面" },
  // { prop: "descInfo", label: "上一层级" },
  // { prop: "descInfo", label: "支持语言" },
  { prop: "descInfo", label: "备注" },
  // { prop: "address", label: "居住地址" },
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
      label: "功能icon",
      prop: "functionIcon",
      type: "upload",
      attrs: {},
      disable: (title: string) => title == "查看"
    },
    {
      label: "功能名称(内部)",
      prop: "functionName",
      type: "input",
      attrs: {
        clearable: true,
        placeholder: "请输入"
      }
    },
    {
      label: "功能编码",
      prop: "functionCode",
      type: "input",
      attrs: {
        clearable: true,
        placeholder: "请输入(如：步数功能编码'steps')"
      },
      disabled: (title: string) => title === "编辑"
    },
    {
      label: "功能大小",
      prop: "functionSize",
      type: "input",
      attrs: {
        clearable: true,
        placeholder: "请输入"
      },
      slots: {
        append() {
          return <>Mb</>;
        }
      }
    },
    {
      label: "所属页面",
      prop: "pageIds",
      type: "select",
      attrs: {
        clearable: true,
        placeholder: "请选择",
        multiple: true
      },
      option: []
    },
    // {
    //   label: "上一层级",
    //   prop: "manufacturersId",
    //   type: "tree-select",
    //   attrs: {
    //     placeholder: "请选择",
    //     disabled: false,
    //     clearable: true,
    //     filterable: true,
    //     showCheckbox: true,
    //     data: [],
    //     multiple: true
    //   },
    //   option: {
    //     data: []
    //   }
    // },
    {
      label: "功能分类",
      prop: "functionTypeId",
      type: "select",
      attrs: {
        clearable: true,
        placeholder: "请选择"
      },
      option: []
    },
    {
      label: {
        content: "功能属性",
        tips: "基本功能: 指为保证设备正常运行所必须具备的功能; <br />常规功能: 指为满足客户个性需求可自定义配置的功能"
      },
      prop: "attributeId",
      type: "select",
      attrs: {
        placeholder: "请选择",
        clearable: true,
        filterable: true
      },
      option: []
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
    functionIcon: [
      {
        required: true,
        message: "请选择所属厂商",
        trigger: "blur"
      }
    ],
    functionName: [
      {
        required: true,
        message: "功能名称（内部）为必填项！",
        trigger: "blur"
      }
    ],
    functionCode: [
      {
        required: true,
        // message: "请选择设备分辨率",
        trigger: "change",
        validator: checkNotChinese
      }
    ],
    functionSize: [
      {
        required: true,
        trigger: "change",
        validator: checkFiveNumber
      }
    ],
    pageIds: [
      {
        required: true,
        message: "请选择所属页面",
        trigger: "blur"
      }
    ],
    functionTypeId: [
      {
        required: true,
        message: "请选择功能分类",
        trigger: "blur"
      }
    ],
    attributeId: [
      {
        required: true,
        message: "请选择功能属性",
        trigger: "blur"
      }
    ]
  }
});
