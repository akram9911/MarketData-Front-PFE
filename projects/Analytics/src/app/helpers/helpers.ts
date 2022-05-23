export const extractMapDataToApexSeriesData = (enumMap) => {
  const data = [];
  Object.keys(enumMap).map((key) => {
    data.push({
      x: key,
      y: enumMap[key],
    });
  });
  return data;
};
