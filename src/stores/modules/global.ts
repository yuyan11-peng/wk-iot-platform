import { defineStore } from "pinia";
import { GlobalState } from "@/stores/interface";
import { DEFAULT_PRIMARY } from "@/config";
import piniaPersistConfig from "@/config/piniaPersist";

export const useGlobalStore = defineStore({
  id: "weike-global",
  // 修改默认值之后，需清除 localStorage 数据
  state: (): GlobalState => ({
    assemblySize: "default",
    // 主题颜色
    primary: DEFAULT_PRIMARY,
    // 深色模式
    isDark: true,
    // 折叠菜单
    isCollapse: false,
    // 页脚
    footer: true
  }),
  getters: {},
  actions: {
    // Set GlobalState
    setGlobalState(...args: ObjToKeyValArray<GlobalState>) {
      this.$patch({ [args[0]]: args[1] });
    }
  },
  persist: piniaPersistConfig("weike-global")
});
