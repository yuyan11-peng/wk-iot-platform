import { ResPage } from "@/api/interface/index";
import { UnitFunction } from "./type";
import http from "@/api";
import { BASEURL } from "@/api/config/servicePort";

/**
 * @name 设备功能
 */

// 获取设备功能列表
export const getUnitFunctionList = (params: UnitFunction.ReqParams) => {
  return http.get<ResPage<UnitFunction.ResList>>(BASEURL + `/function/listPage`, params);
};
//增加
export const addUnitFunction = (params: FormData) => {
  return http.post(BASEURL + `/function/addOrUpdate`, params);
};
// 删除
export const deleteUnitFunction = (params: { functionInfoId: string }) => {
  return http.delete(BASEURL + `/function/del/${params.functionInfoId}`, params);
};
// 根据功能id获取分配的芯片列表
export const getUnitFunctionDetail = (params: { functionId: number }) => {
  return http.get<UnitFunction.ResList[]>(BASEURL + `/chipRelFunction/selectChipList`, params);
};

// 增加或者更新 芯片关联功能信息
export const addChipFunctionList = (params: { type?: number; chipModelIdList?: number[]; functionIdList?: any }) => {
  return http.post(BASEURL + `/chipRelFunction/addOrUpdate`, params);
};
