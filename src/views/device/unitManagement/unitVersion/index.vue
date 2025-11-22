<template>
  <div class="table-box">
    <ProTable ref="proTable" title="设备列表" :columns="columns" :request-api="getTableList">
      <template #tableHeader>
        <el-button type="primary" @click="openDrawer()"> 新增 </el-button>
      </template>
      <!-- 表格操作 -->
      <template #operation="scope">
        <el-button :disabled="scope.row.filePath === ''" type="primary" link @click="handDownFile(scope.row)"> 下载 </el-button>
        <el-button type="danger" link @click="deleteAccount(scope.row)"> 删除 </el-button>
      </template>
    </ProTable>
  </div>
</template>

<script setup lang="tsx" name="unitVersion">
import { ref } from "vue";
import { unitVersion } from "./type";
import { useHandleData } from "@/hooks/useHandleData";
import { ElMessage, ElMessageBox } from "element-plus";
import ProTable from "@/components/ProTable/index.vue";
import { ProTableInstance } from "@/components/ProTable/interface";
import { getEquipmentList, deletequipment } from "./request";
import dayjs from "dayjs";
import { columns } from "./index";

// 获取 ProTable 元素，调用其获取刷新数据方法（还能获取到当前查询参数，方便导出携带参数）
const proTable = ref<ProTableInstance>();
const env = import.meta.env;

// 如果你想在请求之前对当前请求参数做一些操作，可以自定义如下函数：params 为当前所有的请求参数（包括分页），最后返回请求列表接口
// 默认不做操作就直接在 ProTable 组件上绑定	:requestApi="getUserList"
const getTableList = (params: any) => {
  let newParams = JSON.parse(JSON.stringify(params));
  newParams.updateTime && (newParams.startTime = dayjs(newParams.updateTime[0]).unix());
  newParams.updateTime && (newParams.endTime = dayjs(newParams.updateTime[1]).unix());
  delete newParams.updateTime;
  return getEquipmentList(newParams);
};

const openDrawer = () => {
  window.open(env.MODE === "production" ? location.origin + "/designTools" : env.VITE_DEVICE_PLATFORM);
  // location.href('www.baidu.com')
};

// 删除用户信息
const deleteAccount = async (params: unitVersion.ResList) => {
  await useHandleData(deletequipment, { equipmentId: params.id }, `删除`);
  proTable.value?.getTableList();
};

const handDownFile = (row: unitVersion.ResList) => {
  ElMessageBox.confirm("确认下载数据?", "温馨提示", { type: "warning" }).then(() => {
    if (!row.filePath) {
      ElMessage.error("当前没有文件，请先上传文件");
    } else {
      //       useDownload(exportApp, `${row.fileName}`, { fileUrl: row.downloadPath })
      window.open(row.filePath, "_blank");
    }
  });
};
</script>
