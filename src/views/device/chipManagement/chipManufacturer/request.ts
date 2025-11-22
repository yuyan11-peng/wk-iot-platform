import { ResPage } from "@/api/interface/index";
import { ChipManufacturer } from "./type";
import http from "@/api";
import { BASEURL } from "@/api/config/servicePort";

/**
 * @name 芯片厂商
 */

// 获取芯片厂商列表
export const getChipManufacturerList = (params?: ChipManufacturer.ReqParams) => {
  return http.get<ResPage<ChipManufacturer.ResList>>(BASEURL + `/manufacturers/listPage`, params);
};
//增加
export const addChipManufacturer = (params: FormData) => {
  return http.post(BASEURL + `/manufacturers/addOrUpdate`, params);
};
// 删除
export const deleteChipManufacturer = (params: { chipManufacturersId: string }) => {
  return http.delete(BASEURL + "/manufacturers/del/" + `${params.chipManufacturersId}`, params);
};
