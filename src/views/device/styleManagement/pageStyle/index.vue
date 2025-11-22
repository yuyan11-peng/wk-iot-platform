<template>
  <div class="table-box">
    <ProTable ref="proTable" title="样式列表" :columns="columns" :request-api="getTableList">
      <!-- 表格 header 按钮 -->
      <template #tableHeader>
        <el-button type="primary" @click="openDrawer('add')"> 新增 </el-button>
      </template>
      <!-- 表格操作 -->
      <template #operation="{ row }">
        <el-button
          :type="`${row.isDefault === 1 ? 'info' : 'primary'}`"
          :disabled="row.isDefault == 1"
          link
          @click="onDefault(row)"
        >
          设为默认
        </el-button>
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
      width="700px"
      @confirm="saveItem"
    >
    </DialogForm>
  </div>
</template>

<script setup lang="tsx" name="pageStyle">
import { onMounted, ref, watch } from "vue";
import { PageStyle } from "./type";
import { useHandleData } from "@/hooks/useHandleData";
import { ElMessage } from "element-plus";
import ProTable from "@/components/ProTable/index.vue";
// import DialogForm from "@/components/DialogForm/index.vue";
import DialogForm from "@/components/DialogForm/DialogForm";
import { ProTableInstance } from "@/components/ProTable/interface";
import { getstyleManagementList, deletestyleManagement, addstyleManagement, editDefaultMsg } from "./request";
import { dictionaries } from "@/enums/dictionaries";
import dayjs from "dayjs";
import { filterData } from "@/utils/index";
import { title, visible, pageId, screenId, screenNameList, pageNameList, columns, formConfig } from "./index";

const formData = ref<Partial<PageStyle.ResList>>();
// 获取 ProTable 元素，调用其获取刷新数据方法（还能获取到当前查询参数，方便导出携带参数）
const proTable = ref<ProTableInstance>();
const dialogFormRef = ref<TForm.DialogFormExpose>();

const getTableList = (params: any) => {
  let newParams = JSON.parse(JSON.stringify(params));
  newParams.updateTime && (newParams.startTime = dayjs(newParams.updateTime[0]).unix());
  newParams.updateTime && (newParams.endTime = dayjs(newParams.updateTime[1]).unix());
  delete newParams.updateTime;
  return getstyleManagementList(newParams);
};

const openDrawer = async (params: string, row: Partial<PageStyle.ResList> = {}) => {
  formConfig.formItemConfig[7].option = [];
  formConfig.formItemConfig[7].hidden = true;
  const screenList = filterData(screenNameList.value?.data, "entryName", "id");
  dialogFormRef.value?.updateConfig("screenId", { option: screenList });
  const pageList = filterData(pageNameList.value?.data, "entryName", "id");
  dialogFormRef.value?.updateConfig("pageId", { option: pageList });
  if (params === "add") {
    title.value = "新增";
    formData.value = {};
  } else {
    title.value = "编辑";
    formData.value = { ...row };
    if (row.pageName === "上屏页" || row.pageName === "下屏页") {
      const bottomId = pageNameList.value?.data?.find((item: any) => {
        if (row.pageName === "上屏页") {
          return item.entryName == "下屏页";
        } else if (row.pageName === "下屏页") {
          return item.entryName == "上屏页";
        }
      }).id as number;
      const { data } = await getstyleManagementList({ entryId: bottomId, screenId: row.screenId, isShow: 1 });
      const list = filterData(data.records, "styleName", "id");
      formConfig.formItemConfig[7].option = list;
      formConfig.formItemConfig[7].hidden = false;
    } else {
      formConfig.formItemConfig[7].hidden = true;
    }
  }
  visible.value = true;
};

const saveItem = async (form: any) => {
  const screenName = dialogFormRef.value?.getLabel("screenId");
  const pageName = dialogFormRef.value?.getLabel("pageId");
  const pageTypeName = dialogFormRef.value?.getLabel("pageTypeId");
  await addstyleManagement({ ...form, screenName, pageName, pageTypeName });
  ElMessage.success(form.id ? "编辑成功" : "新增成功");
  visible.value = false;
  proTable.value?.getTableList();
};

const deleteAccount = async (params: PageStyle.ResList, title?: string) => {
  if (title === "下架") {
    await useHandleData(
      addstyleManagement,
      { ...params, isShow: params.isShow === 1 ? 0 : 1 },
      params.isShow === 1 ? `下架` : "上架"
    );
  } else {
    await useHandleData(deletestyleManagement, { pageStyleId: params.id }, `删除`);
  }
  proTable.value?.getTableList();
};

// 设为默认
const onDefault = async (row: PageStyle.ResList) => {
  //屏幕尺寸// 备注
  await editDefaultMsg({ defaultType: 2, relationId: row.id, entryId: row.pageId, screenId: row.screenId });
  ElMessage.success("设为默认成功");
  proTable.value?.getTableList();
};

watch([() => pageId.value, () => screenId.value], async () => {
  const pageName = dialogFormRef.value?.getLabel("pageId");
  if ((pageName == "上屏页" || pageName == "下屏页") && screenId.value) {
    const pageId = pageNameList.value?.data?.find((item: any) => {
      if (pageName === "上屏页") {
        return item.entryName == "下屏页";
      } else if (pageName === "下屏页") {
        return item.entryName == "上屏页";
      }
    })?.id as number;
    const { data } = await getstyleManagementList({ entryId: pageId, screenId: screenId.value, isShow: 1 });
    const list = filterData(data.records, "styleName", "id");
    formConfig.formItemConfig[7].option = list;
    formConfig.formItemConfig[7].hidden = false;
  } else {
    formConfig.formItemConfig[7].hidden = true;
  }
});

onMounted(() => {
  dialogFormRef.value?.getDictMsgList(dictionaries.TYPE_CLASSIFYTION, "pageTypeId", "entryName", "id");
});
</script>
