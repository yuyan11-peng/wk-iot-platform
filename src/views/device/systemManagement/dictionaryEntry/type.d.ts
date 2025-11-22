import { CommonParams } from "@/api/interface/common";

export namespace dictionaryEntry {
  export interface ReqParams {
    entryId?: number;
    screenId?: number;
    isShow?: number;
  }
  export interface ResList extends CommonParams {
    entryName: string;
    entryCode: number;
    descInfo: string;
    dictId: number;
    dictName: string;
    isShow: number;
  }
}
