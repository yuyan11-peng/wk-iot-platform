import { CommonParams } from "@/api/interface/common";

export namespace IdImgDesign {
  export interface ReqParams {
    entryId?: number;
    screenId?: number;
    isShow?: number;
  }
  export interface ResList extends CommonParams {
    descInfo: string;
    functionKeyCode: string;
    functionKeyId: number;
    circleAngle: number;
    functionKeyName: string;
    isShow: number;
    idImg: string;
    screenId: number;
    screenName: string;
  }
}
