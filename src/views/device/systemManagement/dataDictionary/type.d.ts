import { CommonParams } from "@/api/interface/common";

export namespace dataDictionary {
  export interface ReqParams {
    keyWord?: string;
  }
  export interface ResList extends CommonParams {
    dictName: string;
    dictCode: string;
    descInfo: string;
  }
}
