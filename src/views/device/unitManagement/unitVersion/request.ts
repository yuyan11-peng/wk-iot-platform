import { ResPage } from "@/api/interface/index";
import { unitVersion } from "./type";
import http from "@/api";
import { BASEURL } from "@/api/config/servicePort";

/**
 * @name 设备版本
 */

// 获取设备信息列表
export const getEquipmentList = (params: unitVersion.ReqParams) => {
  return http.get<ResPage<unitVersion.ResList>>(BASEURL + `/equipment/listPage`, params);
};
//增加
export const addeEuipment = (params: FormData) => {
  return http.post(BASEURL + `/equipment/addOrUpdate`, params);
};
// 删除
export const deletequipment = (params: { equipmentId: string }) => {
  return http.delete(BASEURL + `/equipment/del/${params.equipmentId}`, params);
};
