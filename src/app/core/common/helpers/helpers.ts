import * as moment from "moment";

export const flattenObject = (obj) => {
  const flattened = {};

  Object.keys(obj).forEach((key) => {
    if (typeof obj[key] === "object" && obj[key] !== null) {
      Object.assign(flattened, flattenObject(obj[key]));
    } else {
      flattened[key] = obj[key];
    }
  });

  return flattened;
};

export const SHORTDATE = (value) => {
  return value != null
    ? moment(value).isValid()
      ? moment(value).format("DD-MM-YYYY")
      : null
    : null;
};
export const LONGDATE = (value) => {
  return value != null
    ? moment(value).isValid()
      ? moment(value).format("DDMMYYYYT000000")
      : null
    : null;
};

export const SORTSTRING = (a, b) => {
  return a.ShortName > b.ShortName ? 1 : -1;
};
