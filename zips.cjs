const fs = require("fs");
const path = require("path");
const archiver = require("archiver");
// const DingTalkRobot = require("dingtalk-robot-sdk");
const pkg = require("./package.json");
// let version = ""; // 版本号

// 创建版本号(年月日时分)
(function () {
  const d = new Date();
  const yy = d.getFullYear();
  const MM = d.getMonth() + 1 >= 10 ? d.getMonth() + 1 : "0" + (d.getMonth() + 1);
  const DD = d.getDate() >= 10 ? d.getDate() : "0" + d.getDate();
  // const h = d.getHours() >= 10 ? d.getHours() : "0" + d.getHours();
  // const mm = d.getMinutes() >= 10 ? d.getMinutes() : "0" + d.getMinutes();
  buildTime = `_${yy}-${MM}-${DD}`;
})();
console.log("[__JOEY__] zips:", process.argv);
const env = process.argv[3];
// const envName = envJson[env] ? "_" + envJson[env] : "";
const envName = env ? "_" + env : "";
// 压缩输出文件夹为 zip
const fileName = "wearfit-iot-platform_" + pkg.version + buildTime + envName + ".zip";
const filePath = __dirname + "/build/";
const zipPath = path.resolve(filePath, fileName);
const entryDir = path.resolve(__dirname, "dist");
const outputStream = fs.createWriteStream(zipPath); // 创建输出流
// 判断 build 目录是否存在, 如果不存在则创建该目录
if (!fs.existsSync(filePath)) {
  fs.mkdirSync(filePath);
}
console.log("打包环境:", envName);
console.log("开始打包... \n文件名为:", fileName);

const archive = archiver("zip", {
  zlib: { level: 9 } // 设置压缩级别
});

archive.on("warning", function (err) {
  if (err.code === "ENOENT") {
    console.warn(err);
  } else {
    throw err;
  }
});

archive.on("error", function (err) {
  throw err;
});

// 监听关闭事件
archive.on("close", () => {
  console.log(archive.pointer() + " total bytes");
});

// 将输出流管道到压缩引擎
archive.pipe(outputStream);

// 将 dist 文件夹中的内容添加到压缩包中
archive.glob("**/*", {
  cwd: entryDir,
  dot: true // 包括隐藏文件
});

// 完成压缩并关闭输出流
archive.finalize();

console.log("打包完成!!\n文件路径:", `${zipPath}`);

/* outputStream.on("close", function () {
  // 读取要发送的文件
  const dingFile = fs.readFileSync(zipPath);

  // 初始化钉钉机器人实例
  const robot = new DingTalkRobot({
    sessionWebhook: "https://oapi.dingtalk.com/robot/send?access_token=8602e4e3b00839c4ad9e1ea16b94eae9"
  });

  // 设置钉钉机器人消息内容
  const message = {
    msgtype: "file",
    file: {
      media_id: dingFile.toString("base64"),
      file_name: fileName
    },
    at: {
      atMobiles: ["15919701687"],
      isAtAll: false
    }
  };

  // 发送钉钉机器人消息
  robot
    .send(message)
    .then(() => console.log("File has been sent successfully!"))
    .catch((error) => console.error(error));
});
 */
