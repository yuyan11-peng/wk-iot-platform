// 后端微服务模块前缀
export const PORT1 = "/iot"; //生产
export const PORT2 = "/howeartest/iot"; // 测试
export const PORT3 = "/api"; //上传

const env = import.meta.env.MODE;
export const BASEURL = env === "production" ? PORT1 : PORT2;
