import { ResPage } from "@/api/interface/index";
import { PageStyle } from "./type";
import http from "@/api";
import { BASEURL } from "@/api/config/servicePort";

/**
 * @name 页面管理
 */

// 获取样式管理列表
export const getstyleManagementList = (params: PageStyle.ReqParams) => {
  return http.get<ResPage<PageStyle.ResList>>(BASEURL + `/pageStyle/listPage`, params);
};
//增加
export const addstyleManagement = (params: FormData) => {
  return http.post(BASEURL + `/pageStyle/addOrUpdate`, params);
};
// 删除
export const deletestyleManagement = (params: { pageStyleId: string }) => {
  return http.delete(BASEURL + `/pageStyle/del/${params.pageStyleId}`, params);
};
// 设为默认
export const editDefaultMsg = (params: { defaultType: number; relationId: number; entryId?: number; screenId: number }) => {
  return http.post(BASEURL + `/defaultInfo/addOrUpdate`, params);
};
