import { ResPage } from "@/api/interface/index";
import { dataDictionary } from "./type";
import http from "@/api";
import { BASEURL } from "@/api/config/servicePort";

/**
 * @name 数据字典
 */

// 获取数据字典列表
export const getDataDictionaryList = (params: dataDictionary.ReqParams, loading?: boolean) => {
  return http.get<ResPage<dataDictionary.ResList>>(BASEURL + `/dictInfo/listPage`, params, { loading });
};
//增加
export const addDataDictionary = (params: FormData) => {
  return http.post(BASEURL + `/dictInfo/addOrUpdate`, params);
};
// 删除
export const deleteDataDictionary = (params: { dictInfoId: string }) => {
  return http.delete(BASEURL + `/dictInfo/del/${params.dictInfoId}`, params);
};

/**
 * @name 根据dictCode查找字典条目
 */
export const getDictMsg = (params: { dictCode: string }, loading?: boolean) => {
  return http.get(BASEURL + `/entryInfo/listByDictCode`, params, { loading });
};
