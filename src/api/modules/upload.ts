import { Upload } from "@/api/interface/index";
import { PORT1, PORT3 } from "@/api/config/servicePort";
import http from "@/api";

/**
 * @name 文件上传模块
 */
// 图片上传
export const uploadImg = (data: FormData) => {
  return http.post<Upload.ResFileUrl>(PORT3 + `/tool/aliYun/uploadFile`, { data });
};

// 视频上传
export const uploadVideo = (params: FormData) => {
  return http.post<Upload.ResFileUrl>(PORT1 + `/file/upload/video`, params);
};
