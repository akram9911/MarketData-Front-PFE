import * as moment from "moment";
import {
  CurveSearchCriteria,
  CurveSearchCriteriaRics,
} from "../../rates/models/search/curve-criteria.model";

export class MarketDataHelpers {
  static buildSnapTime(
    criteria: CurveSearchCriteria | CurveSearchCriteriaRics
  ): moment.Moment {
    if (criteria.SnapTime != null && criteria.DssSnapTime != null) {
      const time = moment(criteria.SnapTime, "HH:mm:ss");
      return moment(criteria.DssSnapTime)
        .add(time.get("hours"), "hours")
        .add(time.get("minutes"), "minutes")
        .add(time.get("seconds"), "seconds");
    }
    return null;
  }
}
