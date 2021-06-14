import * as moment from "moment";

export class GraphHelpers {
  static generateXAxisTicks(data: any[], minTicks: number, fieldName: string) {
    if (data.length <= minTicks) {
      return null;
    } else {
      let year = 0;
      return data.map((element) => {
        if (year != 0 && new Date(element[fieldName]).getFullYear() != year) {
          year = new Date(element[fieldName]).getFullYear();
          return Date.parse(element[fieldName]);
        } else if (year == 0) {
          year = new Date(element[fieldName]).getFullYear();
          return Date.parse(element[fieldName]);
        }
        return null;
      });
    }
  }

  static xTickDateFormat(val) {
    return moment(val).format("D/MM/YYYY");
  }
}
