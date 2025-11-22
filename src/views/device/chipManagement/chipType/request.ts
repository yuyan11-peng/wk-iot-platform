import { ResPage } from "@/api/interface/index";
import { ChipType } from "./type";
import http from "@/api";
import { BASEURL } from "@/api/config/servicePort";

/**
 * @name 芯片型号
 */

// 获取芯片型号列表
export const getChipTypeList = (params: ChipType.ReqParams) => {
  return http.get<ResPage<ChipType.ResList>>(BASEURL + `/chipModel/listPage`, params);
};
//增加
export const addChipType = (params: FormData) => {
  return http.post(BASEURL + `/chipModel/addOrUpdate`, params);
};
// 删除
export const deleteChipType = (params: { chipModelId: string }) => {
  return http.delete(BASEURL + `/chipModel/del/${params.chipModelId}`, params);
};
