// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import { CONSTS } from './environment.consts';

export const BASE_URL = CONSTS.BASE_URL_VPS;


export const environment = {
  production: false,
  environmentName : 'Vps',
  REALTIME_NOTIFICATIONS : false,

  BASE_URL,
  PRICING_URL: BASE_URL  + CONSTS.PRICING_API_NAME + CONSTS.API_VERSION_SUFFIX,
  QR_API_URL: BASE_URL + CONSTS.QR_API_NAME + CONSTS.API_VERSION_SUFFIX,
  //REFERENTIAL_API_URL: BASE_URL + CONSTS.REFERENTIAL_API_NAME + CONSTS.API_VERSION_SUFFIX,
  REFERENTIAL_API_URL: '' + CONSTS.API_VERSION_SUFFIX,
  MARKET_API_URL: BASE_URL + CONSTS.MARKET_API_NAME + CONSTS.API_VERSION_SUFFIX,
  SECURITY_API_URL : BASE_URL + CONSTS.SECURITY_API_NAME + CONSTS.API_VERSION_SUFFIX,
  DEALS_API_URL: BASE_URL + CONSTS.DEALS_API_NAME + CONSTS.API_VERSION_SUFFIX,
  DEALS_ETL_API_URL: BASE_URL + CONSTS.DEALS_ETL_API_NAME + CONSTS.API_VERSION_SUFFIX,
  DOCUMENTATION_API_URL: BASE_URL + CONSTS.PLATFORMDOCS_API_NAME + CONSTS.API_VERSION_SUFFIX,
  QUANTHUB_API_URL: BASE_URL + CONSTS.QUANTHUB_API_NAME + CONSTS.API_VERSION_SUFFIX,

  ADDIN_URL : `${BASE_URL}/downloads/addin.zip`,

  VERSION: require('../../package.json').version,
  APP_EMAIL: "platform@cdgcapital.ma",
  // TinyMCE Config
  WIRIS_PLUGIN_PATH: `${BASE_URL}/PSW/assets/scripts/plugin.min.js`,

  manualEndpoints : false,
  bypassSecurity : false,
  PRICING_API_NAME : "",
  QR_API_NAME : "",
  REFERENTIAL_API_NAME : "",
  MARKET_API_NAME : "",
  SECURITY_API_NAME : "",
  DEALS_API_NAME : "",
  DEALS_ETL_API_NAME : "",
  QUANTHUB_API_NAME : ""
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
