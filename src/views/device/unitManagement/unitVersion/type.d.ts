import { CommonParams } from "@/api/interface/common";

export namespace unitVersion {
  export interface ReqParams {
    keyWord?: string;
    entryId: string;
  }
  export interface ResList extends CommonParams {
    bluetoothName: string;
    projectCode: string;
    equipmentVersion: string;
    previewImg: string;
    descInfo: string;
    chipId: number;
    chipName: string;
    screenId: number;
    screenName: string;
    buildStatus: number;
    buildStatusId: number;
    filePath: string;
    creatorName: string;
  }
}
