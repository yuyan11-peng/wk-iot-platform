/**
 * @description：一些前端写死的数据
 */
import create from "@/utils/create";
import { SWITCH } from "./key";

export const STATE = [
  { label: "上架", value: SWITCH.ON },
  { label: "下架", value: SWITCH.OFF }
];

export default create({
  STATE
});
