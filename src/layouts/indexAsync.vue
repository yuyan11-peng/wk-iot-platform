<!-- 💥 这里是异步加载 LayoutComponents -->
<template>
  <suspense>
    <template #default>
      <component :is="classic" />
    </template>
    <template #fallback>
      <Loading />
    </template>
  </suspense>
</template>

<script setup lang="ts" name="layoutAsync">
// import { computed, defineAsyncComponent, type Component } from "vue";
// import { useGlobalStore } from "@/stores/modules/global";
import Loading from "@/components/Loading/index.vue";
import classic from "./LayoutClassic/index.vue";
</script>

<style scoped lang="scss">
.layout {
  min-width: 600px;
}
</style>
