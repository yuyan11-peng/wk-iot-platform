// ? Element 常用表单校验规则

/**
 *  @rule 手机号
 */
export function checkPhoneNumber(rule: any, value: any, callback: any) {
  const regexp = /^(((13[0-9]{1})|(15[0-9]{1})|(16[0-9]{1})|(17[3-8]{1})|(18[0-9]{1})|(19[0-9]{1})|(14[5-7]{1}))+\d{8})$/;
  if (value === "") callback("请输入手机号码");
  if (!regexp.test(value)) {
    callback(new Error("请输入正确的手机号码"));
  } else {
    return callback();
  }
}

/**
 *  @rule 不能输入中文
 */
export function checkNotChinese(rule: any, value: any, callback: any) {
  const regexp = /^[^\u4e00-\u9fa5]+$/;
  if (value === "") callback("请输入");
  if (!regexp.test(value)) {
    callback(new Error("不能输入中文"));
  } else {
    return callback();
  }
}

/**
 *  @rule 只能输入数字并且最高为五位数和一位小数点
 */
export function checkFiveNumber(rule: any, value: any, callback: any) {
  const regexp = /^\d{1,5}(?:\.\d{1})?$/;
  if (value === "") callback("请输入");
  if (!regexp.test(value)) {
    callback(new Error("只能输入数字并且最大长度五位数和一位小数点"));
  } else {
    return callback();
  }
}

/**
 *  @rule 只能输入数字并且最高为三位数
 */
export function checkThreeNumber(rule: any, value: any, callback: any) {
  const regexp = /^[0-9]\d{0,2}$/;
  if (value === "") callback("请输入");
  if (!regexp.test(value)) {
    callback(new Error("只能输入数字并且最大长度为三位数"));
  } else {
    return callback();
  }
}
