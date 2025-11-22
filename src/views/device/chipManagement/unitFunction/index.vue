<template>
  <div class="table-box">
    <ProTable ref="proTable" title="用户列表" :columns="columns" :request-api="getTableList">
      <!-- 表格 header 按钮 -->
      <template #tableHeader>
        <el-button type="primary" @click="openDrawer('add')"> 新增 </el-button>
      </template>
      <!-- 表格操作 -->
      <template #operation="{ row }">
        <el-button type="primary" link @click="handChip(row.id)"> 适配芯片 </el-button>
        <el-button :type="`${row.isShow === 0 ? 'primary' : 'danger'}`" link @click="deleteAccount(row, '下架')">
          {{ row.isShow === 0 ? "上架" : "下架" }}
        </el-button>
        <el-button type="primary" link @click="openDrawer('look', row)"> 查看 </el-button>
        <el-button type="primary" link @click="openDrawer('edit', row)"> 编辑 </el-button>
        <el-button type="danger" link @click="deleteAccount(row)"> 删除 </el-button>
      </template>
    </ProTable>
    <DialogForm
      ref="dialogFormRef"
      :title="title"
      :form-config="formConfig"
      :form-data="formData"
      v-model="visible"
      @confirm="saveItem"
    >
    </DialogForm>
    <el-dialog v-model="fitiVisible" destroy-on-close width="30%" title="适配芯片">
      <div class="dialogTable">
        <TreeFilter
          ref="treeRef"
          :data="treeList"
          :default-value="checkedList"
          check-strictly
          @change="change"
          multiple
          style="width: 80%; margin: 0 auto"
        ></TreeFilter>
      </div>
      <template v-if="title !== '查看'" #footer>
        <el-button @click="fitiVisible = false">取消</el-button>
        <el-button type="primary" @click="submit"> 保存 </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="tsx" name="unitFunction">
import { ref, onMounted } from "vue";
import { useHandleData } from "@/hooks/useHandleData";
import { UnitFunction } from "./type";
import { ElMessage } from "element-plus";
import ProTable from "@/components/ProTable/index.vue";
// import DialogForm from "@/components/DialogForm/index.vue";
import DialogForm from "@/components/DialogForm/DialogForm";
import { ProTableInstance } from "@/components/ProTable/interface";
import { getUnitFunctionList, addUnitFunction, deleteUnitFunction, getUnitFunctionDetail, addChipFunctionList } from "./request";
import dayjs from "dayjs";
import { filterData } from "@/utils/index";
import TreeFilter from "@/components/TreeFilter/index.vue";
import { typeNameList, columns, formConfig, title, fitiVisible, visible } from "./index";
// import Dialog from "@/components/Dialog/index.vue";
import { dictionaries } from "@/enums/dictionaries";

const formData = ref<Partial<UnitFunction.ResList>>();
const checkedList = ref();
const functionId = ref<number>();
const selectedList = ref<number[]>();
const dialogFormRef = ref<TForm.DialogFormExpose>();
const treeList = ref([]);

// 获取 ProTable 元素，调用其获取刷新数据方法（还能获取到当前查询参数，方便导出携带参数）
const proTable = ref<ProTableInstance>();

// 如果你想在请求之前对当前请求参数做一些操作，可以自定义如下函数：params 为当前所有的请求参数（包括分页），最后返回请求列表接口
// 默认不做操作就直接在 ProTable 组件上绑定	:requestApi="getUserList"
const getTableList = (params: UnitFunction.ReqParams) => {
  let newParams = JSON.parse(JSON.stringify(params));
  newParams.updateTime && (newParams.startTime = dayjs(newParams.updateTime[0]).unix());
  newParams.updateTime && (newParams.endTime = dayjs(newParams.updateTime[1]).unix());
  delete newParams.updateTime;
  return getUnitFunctionList(newParams);
};

const openDrawer = (params: string, row: Partial<UnitFunction.ResList> = {}) => {
  const data = filterData(typeNameList.value.data, "entryName", "id");
  dialogFormRef.value?.updateConfig("functionTypeId", { option: data });
  if (params === "add") {
    formData.value = {};
    title.value = "新增";
  } else if (params === "look") {
    title.value = "查看";
    formData.value = { ...row };
    formData.value.pageIds = (row.pageIds as string).split(",").map((item: string) => +item);
  } else {
    title.value = "编辑";
    formData.value = { ...row };
    formData.value.pageIds = (row.pageIds as string).split(",").map((item: string) => +item);
  }
  visible.value = true;
};

const handChip = async (id: number) => {
  treeList.value = [];
  const { data } = await getUnitFunctionDetail({ functionId: id });
  data.forEach((item: any) => {
    let arr: any = [];
    item.chipModelList.forEach((items: any) => {
      let objs = {
        value: items.id,
        label: items.chipModelName,
        id: items.id,
        isCheck: items.isCheck
      };
      arr.push(objs);
    });
    let obj = {
      label: item.manufacturersName,
      children: arr
    };
    return treeList.value.push(obj as never);
  });
  checkedList.value = data
    .map((item: any) => item.chipModelList)
    .flat()
    .filter((item: any) => item.isCheck)
    .map((item: any) => item.id);
  fitiVisible.value = true;
  functionId.value = id;
};

const saveItem = async (form: any) => {
  const pageNames = dialogFormRef.value?.getLabel("pageIds");
  const functionTypeName = dialogFormRef.value?.getLabel("functionTypeId");
  const attributeName = dialogFormRef.value?.getLabel("attributeId");
  form.pageIds = form.pageIds.join();
  await addUnitFunction({ ...form, pageNames, functionTypeName, attributeName });
  ElMessage.success(form.id ? "编辑成功" : "新增成功");
  visible.value = false;
  proTable.value?.getTableList();
};

// 删除用户信息
const deleteAccount = async (params: UnitFunction.ResList, title?: string) => {
  if (title === "下架") {
    await useHandleData(
      addUnitFunction,
      { ...params, isShow: params.isShow === 1 ? 0 : 1 },
      params.isShow === 1 ? `下架` : "上架"
    );
  } else {
    await useHandleData(deleteUnitFunction, { functionInfoId: params.id }, `删除`);
  }
  proTable.value?.getTableList();
};

const change = (val: number[]) => {
  selectedList.value = val;
};

const submit = async () => {
  if (!selectedList.value) return ElMessage.error("请先选择或者关闭弹窗");
  await addChipFunctionList({ type: 2, chipModelIdList: selectedList.value, functionIdList: [functionId.value] });
  ElMessage.success("保存成功");
  fitiVisible.value = false;
  proTable.value?.getTableList();
};

onMounted(async () => {
  dialogFormRef.value?.getDictMsgList(dictionaries.PAGE_TYPE, "pageIds", "entryName", "id");
  dialogFormRef.value?.getDictMsgList(dictionaries.FUNCTIONAL_ATTRIBUTE, "attributeId", "entryName", "id");
});
</script>
<style lang="scss" scoped>
.dialogTable {
  height: 400px;
  overflow: auto;
}
</style>
