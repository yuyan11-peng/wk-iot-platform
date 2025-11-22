export interface IOptionItem {
  text: string;
  key?: string;
  value: number | string;
}

export interface IDataJson {
  [key: string]: any;
}

const formateOption = (opt: IDataJson) => {
  return Object.entries(opt).reduce((result: IOptionItem[], [key, value]) => {
    result.push({ text: key, key, value });
    return result;
  }, []);
};

const create = (option: IDataJson) => {
  return Object.entries(option).reduce((result: IDataJson, [key, opt]) => {
    result[key] = formateOption(opt);
    return result;
  }, {});
};

export default create;
