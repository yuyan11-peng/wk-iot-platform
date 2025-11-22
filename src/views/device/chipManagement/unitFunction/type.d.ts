import { CommonParams } from "@/api/interface/common";

export namespace UnitFunction {
  export interface ReqParams extends ReqPage {
    entryId?: string;
    keyword?: string;
    startTime?: string;
    endTime?: string;
  }
  export interface ResList extends CommonParams {
    attributeName: string;
    attributeId: number;
    descInfo: string;
    functionCode: string;
    functionIcon: string;
    functionTypeName: string;
    functionTypeId: number;
    functionSize: number;
    isShow: number;
    functionName: number;
    pageIds: string | number[];
    pageNames: string;
  }
}
