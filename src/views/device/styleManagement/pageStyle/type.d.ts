import { CommonParams } from "@/api/interface/common";

export namespace PageStyle {
  export interface ReqParams {
    entryId?: number;
    screenId?: number;
    isShow?: number;
  }
  export interface ResList extends CommonParams {
    descInfo: string;
    isDefault: number;
    isShow: number;
    pageId: number;
    pageName: string;
    pageSize: number;
    pageTypeId: number;
    pageTypeName: string;
    previewImg: string;
    relStyleId: number;
    screenId: number;
    screenName: string;
    styleCode: string;
    styleName: string;
  }
}
