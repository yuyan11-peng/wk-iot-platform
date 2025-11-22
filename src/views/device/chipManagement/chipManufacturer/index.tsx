import { reactive, ref } from "vue";
import { dictionaries } from "@/enums/dictionaries";
import { ColumnProps } from "@/components/ProTable/interface";
import { ElMessage } from "element-plus";
import { getDictMsg } from "@/views/device/systemManagement/dataDictionary/request";
import dayjs from "dayjs";
import { checkPhoneNumber } from "@/utils/eleValidate";
import { ChipManufacturer } from "./type";

export const typeNameList = ref();
export const title = ref("");
export const formData = ref<Partial<ChipManufacturer.ResList>>();
export const visible = ref(false);

// 表格配置
export const columns: ColumnProps[] = [
  { type: "index", label: "#", width: 80 },
  {
    prop: "manufacturersName",
    label: "厂商名称",
    search: { el: "input", label: "关键词", key: "keyword", props: { placeholder: "请输入供应商名称" } }
  },
  {
    label: "厂商类型",
    prop: "typeName"
  },
  {
    prop: "entryId",
    label: "厂商类型",
    isShow: false,
    enum: () => {
      return getDictMsg({ dictCode: dictionaries.MANUFACTURER_TYPE })
        .then(res => {
          typeNameList.value = res;
          return typeNameList.value;
        })
        .catch(err => ElMessage.error(err));
    },
    search: { el: "select", key: "entryId", props: { filterable: true } },
    fieldNames: { label: "entryName", value: "id" }
  },
  {
    // 多级 prop
    prop: "liaisonName",
    label: "联系人"
  },

  { prop: "descInfo", label: "备注" },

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
  { prop: "operation", label: "操作", fixed: "right", width: 200 }
];
export const formConfig = reactive({
  formItemConfig: [
    {
      label: "厂商名称",
      prop: "manufacturersName",
      type: "input",
      attrs: {
        clearable: true,
        placeholder: "请输入"
      },
      disabled: (title: string) => title === "编辑"
    },
    {
      label: "厂商类型",
      prop: "typeId",
      type: "select",
      attrs: {
        clearable: true,
        placeholder: "请选择",
        style: { width: "400px" }
      },
      option: []
    },
    {
      label: "联系人",
      prop: "liaisonName",
      type: "input",
      attrs: {
        placeholder: "请输入供应商联系人"
      }
    },
    {
      label: "联系方式",
      prop: "phone",
      type: "input",
      attrs: {
        placeholder: "请输入"
      }
    },
    {
      label: "备注",
      prop: "descInfo",
      type: "input",
      attrs: {
        type: "textarea",
        placeholder: "请输入描述",
        maxlength: 200
      }
    },
    {
      label: "所在地址",
      prop: "address",
      type: "input",
      attrs: {
        placeholder: "请输入详细地址"
      }
    }
  ],
  rules: {
    manufacturersName: [
      {
        required: true,
        message: "请输入厂商名称",
        trigger: "blur"
      }
    ],
    typeId: [
      {
        required: true,
        message: "请选择厂商类型",
        trigger: "blur"
      }
    ],
    phone: [
      {
        validator: checkPhoneNumber,
        trigger: "blur"
      }
    ]
  }
});
