import { ResPage } from "@/api/interface/index";
import { TypeStyle } from "./type";
import http from "@/api";
import { BASEURL } from "@/api/config/servicePort";

/**
 * @name 芯片厂商
 */

// 获取风格样式列表
export const getTypeStyleList = (params: TypeStyle.ReqParams) => {
  return http.get<ResPage<TypeStyle.ResList>>(BASEURL + `/styleType/listPage`, params);
};
//增加
export const addTypeStyle = (params: FormData) => {
  return http.post(BASEURL + `/styleType/addOrUpdate`, params);
};
// 删除
export const deleteTypeStyle = (params: { styleTypeId: string }) => {
  return http.delete(BASEURL + `/styleType/del/${params.styleTypeId}`, params);
};
// 设为默认
export const editDefaultMsg = (params: { defaultType: number; relationId: number; entryId?: number; screenId: number }) => {
  return http.post(BASEURL + `/defaultInfo/addOrUpdate`, params);
};
