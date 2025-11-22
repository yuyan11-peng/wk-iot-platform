import { ResPage } from "@/api/interface/index";
import { BuiltInDial } from "./type";
import http from "@/api";
import { BASEURL } from "@/api/config/servicePort";

/**
 * @name 内置表盘
 */

// 获取内置表盘列表
export const getBulitInDialList = (params: BuiltInDial.ReqParams) => {
  return http.get<ResPage<BuiltInDial.ResList>>(BASEURL + `/builtInDial/listPage`, params);
};
//增加
export const addBulitInDial = (params: FormData) => {
  return http.post(BASEURL + `/builtInDial/addOrUpdate`, params);
};
// 删除
export const deletBulitInDial = (params: { builtInDialId: string }) => {
  return http.delete(BASEURL + `/builtInDial/del/${params.builtInDialId}`, params);
};
// 设为默认
export const editDefaultMsg = (params: { defaultType: number; relationId: number; entryId?: number; screenId: number }) => {
  return http.post(BASEURL + `/defaultInfo/addOrUpdate`, params);
};
