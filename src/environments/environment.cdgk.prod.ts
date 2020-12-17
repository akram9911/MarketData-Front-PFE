
import { CONSTS } from './environment.consts';

export const BASE_URL = CONSTS.BASE_URL_CDGC_PROD;

export const environment = {
  production: true,
  environmentName: 'cdgkProd',

  BASE_URL,
  PRICING_URL: `${BASE_URL}:1107/api/v1/${CONSTS.API_VERSION_SUFFIX}`,
  QR_API_URL:  `${BASE_URL}:1104/api/v1/${CONSTS.API_VERSION_SUFFIX}`,
  REFERENTIAL_API_URL: `${BASE_URL}:1101/api/v1/${CONSTS.API_VERSION_SUFFIX}`,
  MARKET_API_URL: `${BASE_URL}:1102/api/v1/${CONSTS.API_VERSION_SUFFIX}`,
  SECURITY_API_URL : `${BASE_URL}:1103/api/v1/${CONSTS.API_VERSION_SUFFIX}`,
  DEALS_API_URL: `${BASE_URL}:1108/api/v1/${CONSTS.API_VERSION_SUFFIX}`,
  DEALS_ETL_API_URL: `${BASE_URL}:1109/api/v1/${CONSTS.API_VERSION_SUFFIX}`,
  DOCUMENTATION_API_URL: `${BASE_URL}:-/api/v1/${CONSTS.API_VERSION_SUFFIX}`,
  QUANTHUB_API_URL: `${BASE_URL}:-/api/v1/${CONSTS.API_VERSION_SUFFIX}`,

  //PSW Version
  VERSION: require('../../package.json').version,
  APP_EMAIL: "platform@cdgcapital.ma",

  //the url to the deployed psw
  WIRIS_PLUGIN_PATH: `${BASE_URL}/assets/scripts/plugin.min.js`,
};


