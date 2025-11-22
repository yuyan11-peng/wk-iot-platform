import { ResPage } from "@/api/interface/index";
import { AllocationFunctionType } from "./type";
import http from "@/api";
import { BASEURL } from "@/api/config/servicePort";

/**
 * @name 芯片型号分配功能
 */

// 根据芯片ID分页获取分配的功能列表
export const getChipFunctionList = (params: AllocationFunctionType.ReqParams) => {
  return http.get<ResPage<AllocationFunctionType.ResList>>(BASEURL + `/chipRelFunction/selectFunctionPage`, params);
};
// 增加或者更新 芯片关联功能信息
export const addChipFunctionList = (params: { type?: number; chipModelIdList?: number[]; functionIdList?: any }) => {
  return http.post(BASEURL + `/chipRelFunction/addOrUpdate`, params);
};
// 删除芯片关联功能关系
export const deleteChipFunction = (params: { chipModelId: number; functionId: number }) => {
  return http.delete(BASEURL + `/chipRelFunction/del/${params.chipModelId}/${params.functionId}`, params);
};
