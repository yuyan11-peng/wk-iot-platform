import { ResPage } from "@/api/interface/index";
import { dictionaryEntry } from "./type";
import http from "@/api";
import { BASEURL } from "@/api/config/servicePort";

/**
 * @name 字典条目
 */

// 获取字典条目列表
export const getDictionaryEntryList = (params: dictionaryEntry.ReqParams) => {
  return http.get<ResPage<dictionaryEntry.ResList>>(BASEURL + `/entryInfo/listPage`, params);
};
//增加
export const addDictionaryEntry = (params: FormData) => {
  return http.post(BASEURL + `/entryInfo/addOrUpdate`, params);
};
// 删除
export const deleteDictionaryEntry = (params: { entryInfoId: string }) => {
  return http.delete(BASEURL + `/entryInfo/del/${params.entryInfoId}`, params);
};
