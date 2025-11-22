import { CommonParams } from "@/api/interface/common";

export namespace AllocationFunctionType {
  export interface ReqParams {
    isCheck: string;
    chipModelId: string;
    keyword?: string;
  }
  export interface ResList extends CommonParams {
    functionName: string;
    functionCode: string;
    descInfo: string;
    functionIcon: string;
    pageIds: string;
    pageNames: string;
    functionTypeId: number;
    functionTypeName: string;
    attributeId: number;
    attributeName: string;
    functionSize: number;
    isShow: number;
    isCheck: number;
  }
}
