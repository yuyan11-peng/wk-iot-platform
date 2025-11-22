import { ColumnProps } from "@/components/ProTable/interface";
import { getDictMsg } from "@/views/device/systemManagement/dataDictionary/request";
import { dictionaries } from "@/enums/dictionaries";
import { STATE } from "@/enums/const";
import dayjs from "dayjs";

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
    prop: "screenName",
    label: "设备分辨率",
    search: { el: "input", label: "关键词", key: "keyword", props: { placeholder: "请输入蓝牙名称/设备编号" } }
  },
  {
    prop: "screenId",
    label: "设备分辨率",
    isShow: false,
    enum: () => getDictMsg({ dictCode: dictionaries.RESOLUTION }),
    search: { el: "select", props: { filterable: true } },
    fieldNames: { label: "entryName", value: "id" }
  },
  {
    // 多级 prop
    prop: "bluetoothName",
    label: "蓝牙名称"
    // search: { el: "input", props: { filterable: true } }
  },
  { prop: "projectCode", label: "设备编号" },
  { prop: "equipmentVersion", label: "版本号" },
  { prop: "chipName", label: "芯片型号" },
  {
    prop: "isShow",
    label: "状态",
    enum: STATE,
    search: { el: "select", props: { filterable: true } }
    // fieldNames: { label: "userLabel", value: "userStatus" }
  },
  { prop: "descInfo", label: "版本简介" },
  { prop: "creatorName", label: "创建人" },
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
  { prop: "operation", label: "操作", fixed: "right", width: 150 }
];
