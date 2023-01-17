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


export const extractTenorDataToApexSeriesData = (tenorData) => {
  const data = [];
  tenorData.map((x) => {
    data.push({
      x: x.Tenor,
      y: x.Price,
    });
  });
  return data;
};

