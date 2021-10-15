import { CONSTS } from "src/environments/environment.consts";

export const ExtractPathFromProjectName = (projectName) => {
  switch (projectName) {
    case CONSTS.DEALS_PROJECT_NAME:
      return CONSTS.DEALS_API_NAME;
    case CONSTS.REFERENTIAL_PROJECT_NAME:
      return CONSTS.REFERENTIAL_API_NAME;
    case CONSTS.MARKET_PROJECT_NAME:
      return CONSTS.MARKET_API_NAME;
    case CONSTS.PRICING_PROJECT_NAME:
      return CONSTS.PRICING_API_NAME;
    default:
      break;
  }
};
