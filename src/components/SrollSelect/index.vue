<template>
  <el-select
    style="width: 100%"
    v-bind="$attrs"
    v-model="selectId"
    filterable
    clearable
    remote
    :remote-method="remoteMethod"
    @clear="onSearch"
    @visible-change="visableChange"
    @change="change"
    placeholder="请选择"
  >
    <div
      v-infinite-scroll="load"
      infinite-scroll-immediate="false"
      :infinite-scroll-disabled="vDisabled"
      :infinite-scroll-delay="500"
      style="overflow-y: hidden"
    >
      <el-option
        v-for="item in selectOption"
        :key="item[fieldNames.value]"
        :label="item[fieldNames.label]"
        :value="item[fieldNames.value]"
      >
      </el-option>
    </div>
  </el-select>
</template>

<script lang="ts" setup>
import { ElMessage } from "element-plus";
import { ref, computed, reactive, onMounted, unref } from "vue";

type Type = "vSroll" | "search" | "remote";
interface Pagination {
  pageNum: number;
  pageSize: number;
  keyword?: string;
}

type FieldNamesProps = {
  label: string;
  value: string;
  children?: string;
};

interface Props {
  // option: any;
  api: any;
  id?: number | string | undefined;
  keyword?: string;
  fieldNames?: FieldNamesProps;
  initParam?: any; // 初始化请求参数 ==> 非必传（默认为{}）
}

const props = withDefaults(defineProps<Props>(), {
  keyword: "keyword",
  initParam: {}
});

const emits = defineEmits(["update:modelVlaue", "update:chosedLabel"]);

const pagination = reactive<Pagination>({
  pageNum: 2,
  pageSize: 10
});

// 执行getSelectMoreOption返回来的接口返回值 冗余了
const selectOptionList = ref<any>({
  option: [],
  disabled: false
});

const selectId = ref(props.id);
// 下拉框的值
const selectOption = ref([]);
const vDisabled = ref(false);
const queryWord = ref(props.keyword);

const getSelectMoreOption = async (type: Type, params?: string) => {
  if (!props.api) return;
  if (type == "vSroll") {
    selectOptionList.value.option = [];
    pagination.pageNum++;
    const response = await props.api(props.initParam ? { ...props.initParam, ...pagination } : { ...pagination }, false);
    // 判断如果返回来的是空数组了 就禁用掉
    if (+response.data.current > +response.data.pages) {
      selectOptionList.value.disabled = true;
      ElMessage.warning("我也是有底线的");
    }
    const data = filterData(response.data);
    selectOptionList.value.option = [...unref(selectOption), ...data];
  } else if (type == "search") {
    pagination.pageNum = 1;
    const response = await props.api(props.initParam ? { ...props.initParam, ...pagination } : { ...pagination }, false);
    const data = filterData(response.data);
    selectOptionList.value.option = data;
  } else if (type == "remote") {
    let newParams = JSON.parse(JSON.stringify(pagination));
    newParams.keyword = params;
    if (props.keyword !== "keyword") {
      newParams.keyword && (newParams[queryWord.value] = params);
      delete newParams.keyword;
    }
    newParams.pageNum = 1;
    const { data } = await props.api(props.initParam ? { ...props.initParam, ...newParams } : { ...newParams }, false);
    selectOptionList.value.option = filterData(data);
  } else {
    return;
  }
  return selectOptionList.value || [];
};

const filterData = (data: any) => {
  return Array.isArray(data) ? data : data.records;
};

const remoteMethod = (params: string) => {
  if (!params) return;
  setTimeout(async () => {
    const { option } = await getSelectMoreOption("remote", params);
    selectOption.value = option;
  }, 500);
};

const onSearch = async () => {
  selectOption.value = [];
  const { option } = await getSelectMoreOption("search");
  selectOption.value = option;
};

const load = async () => {
  const list = await getSelectMoreOption("vSroll");
  selectOption.value = list.option;
  vDisabled.value = list.disabled;
};

const visableChange = async (visable: boolean) => {
  if (!selectOption.value.length && !visable) {
    await onSearch();
  }
};

// 判断 fieldNames 设置 label && value && children 的 key 值
const fieldNames = computed(() => {
  return {
    label: props.fieldNames?.label ?? "label",
    value: props.fieldNames?.value ?? "value"
  };
});

// 接口提交的时候可以拿这个找到label
const chosedOpion = ref();

const change = (params: string | number) => {
  if (!selectOption.value.length) return;
  chosedOpion.value = selectOption.value?.find((item: any) => item[fieldNames.value.value] === params);
  if (chosedOpion.value) {
    emits("update:chosedLabel", chosedOpion.value[fieldNames.value?.label] || fieldNames.value.label);
  }
};
onMounted(() => {
  onSearch();
});
defineExpose({
  chosedOpion
});
</script>
