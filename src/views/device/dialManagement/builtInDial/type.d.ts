import { CommonParams } from "@/api/interface/common";

export namespace BuiltInDial {
  export interface ReqParams {
    entryId?: number;
    screenId?: number;
    isShow?: number;
  }
  export interface ResList extends CommonParams {
    descInfo: string;
    dialCode: string;
    dialName: string;
    isDefault: number;
    dialSize: number;
    dialTypeId: number;
    isShow: number;
    dialTypeName: string;
    previewImg: string;
    pageSize: number;
    screenId: number;
    screenName: string;
    styleCode: string;
    styleName: string;
  }
}
