<template>
  <div class="table-box">
    <ProTable ref="proTable" title="条目列表" :columns="columns" :request-api="getTableList">
      <!-- 表格 header 按钮 -->
      <template #tableHeader>
        <el-button type="primary" @click="openDrawer('add')"> 新增 </el-button>
      </template>
      <!-- 表格操作 -->
      <template #operation="{ row }">
        <el-button :type="`${row.isShow === 0 ? 'primary' : 'danger'}`" link @click="deleteAccount(row, '下架')">
          {{ row.isShow === 0 ? "上架" : "下架" }}
        </el-button>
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
      width="36%"
      @confirm="saveItem"
    >
    </DialogForm>
  </div>
</template>

<script setup lang="tsx" name="dictionaryEntry">
import { ref } from "vue";
import { dictionaryEntry } from "./type";
import { useHandleData } from "@/hooks/useHandleData";
import { ElMessage } from "element-plus";
import ProTable from "@/components/ProTable/index.vue";
import DialogForm from "@/components/DialogForm/DialogForm";
import { ProTableInstance } from "@/components/ProTable/interface";
import { getDictionaryEntryList, deleteDictionaryEntry, addDictionaryEntry } from "./request";
import dayjs from "dayjs";
import { columns, formConfig, title, visible } from "./index";

const formData = ref<Partial<dictionaryEntry.ResList>>();
// 获取 ProTable 元素，调用其获取刷新数据方法（还能获取到当前查询参数，方便导出携带参数）
const proTable = ref<ProTableInstance>();
const dialogFormRef = ref<TForm.DialogFormExpose>();

// 如果你想在请求之前对当前请求参数做一些操作，可以自定义如下函数：params 为当前所有的请求参数（包括分页），最后返回请求列表接口
// 默认不做操作就直接在 ProTable 组件上绑定	:requestApi="getDictionaryEntry"
const getTableList = (params: any) => {
  let newParams = JSON.parse(JSON.stringify(params));
  newParams.updateTime && (newParams.startTime = dayjs(newParams.updateTime[0]).unix());
  newParams.updateTime && (newParams.endTime = dayjs(newParams.updateTime[1]).unix());
  delete newParams.updateTime;
  return getDictionaryEntryList(newParams);
};

const openDrawer = (params: string, row: Partial<dictionaryEntry.ResList> = {}) => {
  title.value = params === "add" ? "新增" : "编辑";
  formData.value = row ? { ...row } : {};
  visible.value = true;
};

const saveItem = async (form: any) => {
  form.dictName = dialogFormRef.value?.getLabel("dictId") ?? form.dictName;
  await addDictionaryEntry({ ...form });
  ElMessage.success(form.id ? "编辑成功" : "新增成功");
  visible.value = false;
  proTable.value?.getTableList();
};

// 删除用户信息
const deleteAccount = async (params: dictionaryEntry.ResList, title?: string) => {
  if (title === "下架") {
    await useHandleData(
      addDictionaryEntry,
      { ...params, isShow: params.isShow === 1 ? 0 : 1 },
      params.isShow === 1 ? `下架` : "上架"
    );
  } else {
    await useHandleData(deleteDictionaryEntry, { entryInfoId: params.id }, `删除`);
  }
  proTable.value?.getTableList();
};
</script>
