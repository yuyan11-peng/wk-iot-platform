import { CommonParams } from "@/api/interface/common";

export namespace ChipType {
  export interface ReqParams extends ReqPage {
    entryId?: string;
    keyword?: string;
    startTime?: string;
    endTime?: string;
  }
  export interface ResList extends CommonParams {
    chipModelName: string;
    descInfo: string;
    isCheck: null;
    isShow: number;
    manufacturersId: number;
    manufacturersName: string;
    memory: number;
    screenIds: string | number[];
    screenNames: string;
  }
}
