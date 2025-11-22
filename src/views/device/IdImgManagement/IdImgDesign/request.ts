import { ResPage } from "@/api/interface/index";
import { IdImgDesign } from "./type";
import http from "@/api";
import { BASEURL } from "@/api/config/servicePort";

/**
 * @name ID图管理
 */

// 获取ID设计图列表
export const getIdDesignList = (params: IdImgDesign.ReqParams) => {
  return http.get<ResPage<IdImgDesign.ResList>>(BASEURL + `/idDesign/listPage`, params);
};
//增加
export const addIdDesignList = (params: FormData) => {
  return http.post(BASEURL + `/idDesign/addOrUpdate`, params);
};
// 删除
export const deleteIdDesignList = (params: { idDesignId: string }) => {
  return http.delete(BASEURL + `/idDesign/del/${params.idDesignId}`, params);
};
