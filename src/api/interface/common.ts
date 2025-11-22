// 后端返回接口通常都有这几个字段
export interface CommonParams {
  createTime: number;
  createUserId: number;
  updateTime: number;
  updateUserId: number;
  remark: string;
  id: number;
}
