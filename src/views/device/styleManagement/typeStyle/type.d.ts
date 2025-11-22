import { CommonParams } from "@/api/interface/common";

export namespace TypeStyle {
  export interface ReqParams {
    entryId?: number;
    screenId?: number;
    isShow?: number;
  }
  export interface ResList extends CommonParams {
    typeName: string;
    typeCode: number;
    descInfo: string;
    previewImg: string;
    pageId: number;
    pageName: string;
    typeId: number;
    typeDesc: string;
    circleAngle: number;
    isShow: number;
    screenId: number;
    screenName: string;
    styleSize: number;
    isDefault: number;
  }
}
