// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,

  PRICING_URL: "http://151.106.35.191/pricing/api/v1",
  QR_API_URL: "http://151.106.35.191/qr/api/v1",
  //QR_API_URL: "http://172.23.23.239:2226/api/v1",
  REFERENTIAL_API_URL: "http://151.106.35.191/referential/api/v1",
  //REFERENTIAL_API_URL: "http://localhost:65462/api/v1",
  MARKET_API_URL: "http://151.106.35.191/marketdataconnector/api/v1",
  //MARKET_API_URL: "http://172.23.23.239:1220/api/v1",
  //SECURITY_API_URL : "http://platform.cdg.com:1103/api/v1",
  SECURITY_API_URL : "http://151.106.35.191/security//api/v1",
  //SECURITY_API_URL: "http://172.23.23.238:1103/api/v1",
  DEALS_API_URL: "http://151.106.35.191/deals/api/v1",
  DEALS_ETL_API_URL: "http://172.23.23.238:1109/api/v1",
  DOCUMENTATION_API_URL: "http://151.106.35.191/platform-docs/api/v1/",
  QUANTHUB_API_URL: "http://151.106.35.191/quant-hub/api/v1/",

  //DEALS_API_URL : "http://172.23.23.239:1260/api/v1"
  //DEALS_API_URL : "http://172.23.23.238:1109/api/v1"

  APP_EMAIL: "platform@cdgcapital.ma",

  //TinyMCE Config
  WIRIS_PLUGIN_PATH: "http://151.106.35.191/PSW/assets/scripts/plugin.min.js",

  /* PRICING_URL: "http://172.23.23.238:1107/api/v1",
  QR_API_URL: "http://172.23.23.238:1104/api/v1",
  REFERENTIAL_API_URL: "http://172.23.23.238:1101/api/v1",
  MARKET_API_URL: "http://172.23.23.238:1102/api/v1",
  SECURITY_API_URL : "http://platform.cdg.com:1103/api/v1",
  DEALS_API_URL : "http://172.23.23.238:1108/api/v1",
  DEALS_ETL_API_URL : "http://172.23.23.238:1109/api/v1", */
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
