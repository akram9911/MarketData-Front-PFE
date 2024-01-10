
import { CONSTS } from './environment.consts';

export const BASE_URL = CONSTS.BASE_URL_CDGC_PROD;

export const environment = {
  production: true,
  environmentName: 'cdgkProd',
  REALTIME_NOTIFICATIONS : false,


  BASE_URL,
  PRICING_URL: `${BASE_URL}:1107/${CONSTS.API_VERSION_SUFFIX}`,
  QR_API_URL:  `${BASE_URL}:1104/${CONSTS.API_VERSION_SUFFIX}`,
  REFERENTIAL_API_URL: `${BASE_URL}:1101/${CONSTS.API_VERSION_SUFFIX}`,
  MARKET_API_URL: `${BASE_URL}:1102/${CONSTS.API_VERSION_SUFFIX}`,
  SECURITY_API_URL : `${BASE_URL}:1103/${CONSTS.API_VERSION_SUFFIX}`,
  DEALS_API_URL: `${BASE_URL}:1108/${CONSTS.API_VERSION_SUFFIX}`,
  DEALS_ETL_API_URL: `${BASE_URL}:1109/${CONSTS.API_VERSION_SUFFIX}`,
  DOCUMENTATION_API_URL: `${BASE_URL}:1110/${CONSTS.API_VERSION_SUFFIX}`,
  QUANTHUB_API_URL: `${BASE_URL}:1111/${CONSTS.API_VERSION_SUFFIX}`,

  ADDIN_URL : `${BASE_URL}/downloads/addin.zip`,

  // PSW Version
  VERSION: require('../../package.json').version,
  APP_EMAIL: "platform@cdgcapital.ma",

  // the url to the deployed psw
  WIRIS_PLUGIN_PATH: `${BASE_URL}/assets/scripts/plugin.min.js`,
  manualEndpoints : false,
  bypassSecurity : false,

  PRICING_API_NAME : ":1107/",
  QR_API_NAME : ":1104/",
  REFERENTIAL_API_NAME : ":1101/",
  MARKET_API_NAME : ":1102/",
  SECURITY_API_NAME : ":1103/",
  DEALS_API_NAME : ":1108/",
  DEALS_ETL_API_NAME : ":1109/",
  PLATFORMDOCS_API_NAME : ":1110/",
  QUANTHUB_API_NAME : ":1111/",
};


