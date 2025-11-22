<template>
  <div class="table-box">
    <ProTable ref="proTable" title="功能信息" :columns="columns" :request-api="getTableList" :init-param="initParam">
      <template #tableContent>
        <div class="table-title">芯片信息</div>
        <div class="content mtb32">
          <div class="ml20">芯片型号：{{ route.query?.chipModelName }}</div>
          <div class="item">最大尺寸：{{ route.query?.screenNames }}</div>
          <div class="item">所属厂商：{{ route.query?.manufacturersName }}</div>
        </div>
      </template>
      <!-- 表格 header 按钮 -->
      <template #tableHeader>
        <el-button type="primary" @click="openDrawer"> 添加 </el-button>
      </template>
      <template #tableFooter>
        <div class="flx-center mtb8">
          <el-button style="width: 6%" @click="router.back()"> 返回 </el-button>
        </div>
      </template>
      <!-- 表格操作 -->
      <template #operation="{ row }">
        <el-button type="danger" link @click="deleteAccount(row)"> 移除 </el-button>
      </template>
    </ProTable>
    <el-dialog v-model="visible" :title="title" destroy-on-close width="60%">
      <div class="dialogTable">
        <ProTable
          ref="funcProtable"
          title="功能列表"
          :columns="detailColumns"
          :request-api="getTableList"
          :init-param="initParam_detail"
          size="small"
          :selectable="selectable"
        >
          <template #tableHeader="scope">
            <el-button type="primary" @click="batchAdd(scope.selectedListIds)"> 批量添加 </el-button>
          </template>
        </ProTable>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="tsx" name="chipTypeDetail">
import { ref, reactive, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import { AllocationFunctionType } from "./type";
import { useHandleData } from "@/hooks/useHandleData";
import { ElMessage } from "element-plus";
import ProTable from "@/components/ProTable/index.vue";
import { ProTableInstance } from "@/components/ProTable/interface";
import { getChipFunctionList, addChipFunctionList, deleteChipFunction } from "./request";
import { columns, detailColumns } from "./detail";
import { SWITCH } from "@/enums/key";

const route = useRoute();
const router = useRouter();
const title = ref("");
const visible = ref(false);

// 获取 ProTable 元素，调用其获取刷新数据方法（还能获取到当前查询参数，方便导出携带参数）
const proTable = ref<ProTableInstance>();
const funcProtable = ref<ProTableInstance>();

// 如果表格需要初始化请求参数，直接定义传给 ProTable(之后每次请求都会自动带上该参数，此参数更改之后也会一直带上，改变此参数会自动刷新表格数据)
const initParam = reactive({
  chipModelId: route.query.id,
  isCheck: SWITCH.ON
});
const initParam_detail = reactive({
  // isCheck: 2,
  chipModelId: route.query.id
});

// 如果你想在请求之前对当前请求参数做一些操作，可以自定义如下函数：params 为当前所有的请求参数（包括分页），最后返回请求列表接口
// 默认不做操作就直接在 ProTable 组件上绑定	:requestApi="getUserList"
const getTableList = (params: any) => {
  let newParams = JSON.parse(JSON.stringify(params));
  return getChipFunctionList(newParams);
};

const openDrawer = () => {
  visible.value = true;
  title.value = "添加功能";
  nextTick(() => {
    proTable.value?.tableData.forEach(item => {
      funcProtable.value?.element!.toggleRowSelection(item, true);
    });
  });
};

// 禁用并勾选isCheck=1
const selectable = (row: AllocationFunctionType.ResList) => {
  return row.isCheck !== 1;
};

const batchAdd = async (row: number[]) => {
  const chipModelIdList = [(route.query as any)?.id as number];
  if (!row.length) {
    return ElMessage.error("请先选择或者关闭弹窗");
  } else {
    await addChipFunctionList({ type: 1, chipModelIdList: chipModelIdList, functionIdList: row });
  }
  ElMessage.success("批量添加成功");
  visible.value = false;
  funcProtable.value?.getTableList();
  proTable.value?.getTableList();
};

// 删除用户信息
const deleteAccount = async (params: AllocationFunctionType.ResList) => {
  await useHandleData(deleteChipFunction, { chipModelId: route.query.id, functionId: params.id }, `删除`);
  proTable.value?.getTableList();
};
</script>
<style lang="scss" scoped>
@import "./detail.scss";
</style>
