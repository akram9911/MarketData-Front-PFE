export const extractMapDataToApexSeriesData = (enumMap) => {
  let data = [];
  Object.keys(enumMap).map((key) => {
    data.push({
      x: key,
      y: enumMap[key],
    });
  });
  return data;
};
