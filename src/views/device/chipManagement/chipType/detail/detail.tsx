import { ColumnProps } from "@/components/ProTable/interface";
import { STATE } from "@/enums/const";
import dayjs from "dayjs";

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
    label: "功能名称"
  },
  {
    prop: "functionCode",
    label: "功能编码"
  },
  {
    prop: "functionTypeName",
    label: "功能分类"
  },

  { prop: "descInfo", label: "备注" },

  {
    prop: "isShow",
    label: "状态",
    enum: STATE
  },
  {
    prop: "updateTime",
    label: "添加时间",
    width: 180,
    render: scoped => {
      return <>{dayjs.unix(+scoped.row.updateTime).format("YYYY-MM-DD HH:mm:ss")}</>;
    }
  },
  { prop: "operation", label: "操作", fixed: "right", width: 100 }
];

// 弹窗表格配置项
export const detailColumns: ColumnProps[] = [
  { type: "selection", fixed: "left", width: 50 },
  { type: "index", label: "#", width: 50 },
  {
    prop: "functionIcon",
    label: "icon",
    render: scoped => {
      return <el-image src={scoped.row.functionIcon} style="width: 28px; height: 28px"></el-image>;
    }
  },
  {
    prop: "functionName",
    label: "功能名称",
    search: { el: "input", span: 2, label: "关键词", key: "keyword", props: { placeholder: "请输入功能名称/编码" } }
  },
  {
    prop: "functionCode",
    label: "功能编码"
  },
  {
    prop: "functionTypeName",
    label: "功能分类"
  },

  { prop: "descInfo", label: "备注" },

  {
    prop: "isShow",
    label: "状态",
    enum: STATE
  }
];
