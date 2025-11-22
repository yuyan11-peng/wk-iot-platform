import { CommonParams } from "@/api/interface/common";

export namespace ChipManufacturer {
  export interface ReqParams {
    entryId?: number;
    screenId?: number;
    isShow?: number;
  }
  export interface ResList extends CommonParams {
    manufacturersName: string;
    typeId: number;
    liaisonName: string;
    address: string;
    descInfo: string;
    phone: string;
    typeName: string;
  }
}
