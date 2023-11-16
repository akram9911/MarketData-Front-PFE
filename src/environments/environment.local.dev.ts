
import { CONSTS } from './environment.consts';

export const BASE_URL = CONSTS.BASE_URL_LOCAL_DEV;

export const environment = {
  production: false,
  environmentName: 'cdglocaldev',
  REALTIME_NOTIFICATIONS : false,

  BASE_URL,

  PRICING_URL: `${BASE_URL}:63087/${CONSTS.API_VERSION_SUFFIX}`,
  QR_API_URL:  `${BASE_URL}:1280/${CONSTS.API_VERSION_SUFFIX}`,
  REFERENTIAL_API_URL: `${BASE_URL}:65462/${CONSTS.API_VERSION_SUFFIX}`,
  MARKET_API_URL: `${BASE_URL}:62837/${CONSTS.API_VERSION_SUFFIX}`,
  //SECURITY_API_URL : `${BASE_URL}:5050/${CONSTS.API_VERSION_SUFFIX}`,
  SECURITY_API_URL : `${BASE_URL}:49970/${CONSTS.API_VERSION_SUFFIX}`,
  DEALS_API_URL: `${BASE_URL}:1260/${CONSTS.API_VERSION_SUFFIX}`,
  DEALS_ETL_API_URL: `${BASE_URL}:1109/${CONSTS.API_VERSION_SUFFIX}`,
  DOCUMENTATION_API_URL: `${BASE_URL}:3002/${CONSTS.API_VERSION_SUFFIX}`,
  QUANTHUB_API_URL: `${BASE_URL}:3001/${CONSTS.API_VERSION_SUFFIX}`,
  ADDIN_URL : `${BASE_URL}/downloads/addin.zip`,

  // PSW Version
  VERSION: require('../../package.json').version,
  APP_EMAIL: "platform@cdgcapital.ma",

  // the url to the deployed psw
  WIRIS_PLUGIN_PATH: `${BASE_URL}/assets/scripts/plugin.min.js`,

  manualEndpoints : false,
  bypassSecurity : false,

  PRICING_API_NAME : ":64087/",
  QR_API_NAME : ":1280/",
  REFERENTIAL_API_NAME : ":51381/",
  MARKET_API_NAME : ":62837/",
  SECURITY_API_NAME : ":49970/",
  DEALS_API_NAME : ":1260/",
  DEALS_ETL_API_NAME : ":1109/",
  QUANTHUB_API_NAME : ":3001/"
};


