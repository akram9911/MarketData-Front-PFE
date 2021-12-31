import { CurveType } from "projects/MarketData/src/app/common/enums.enum";

export class Configuration {
  ID: number;
  Name: string;
}

export const CONFIGURATIONS = [
  { ID: 1, Name: "Par Défaut" },
  { ID: 2, Name: "2021" },
  { ID: 3, Name: "Config 3" },
  { ID: 4, Name: "Config 4" },
];

export class Desk {
  ID: number;
  Name: string;
}

export const DESKS = [
  { ID: 1, Name: "MO" },
  { ID: 2, Name: "SDM" },
];

export class CurveTypeConfiguration {
  ID: number;
  CurveType: string;
  Tenor: string;
  Issuer: string;
  Country: string;
  CurrencyOne: string;
  CurrencyTwo: string;
}

export const CURVE_TYPE_CONFIGURATIONS: CurveTypeConfiguration[] = [
  {
    ID: 1,
    CurveType: "Bond",
    Tenor: "",
    Issuer: "Gov",
    Country: "Fr",
    CurrencyOne: "",
    CurrencyTwo: "",
  },
];

export class SwapInstrumentConfiguration {
  ID: number;
  Desk: Desk;
  Intrument: string;
  Folder: string;
  ConfigurationID: number;
  IsDefault: boolean;
}

export class SwapCurveType {
  ID: number;
  SwapConfigID: number;
  Curve: string;
  Currency: string;
  CurveTypeID: number;
  IsBasedOnCustomFixing: boolean;
  CustomFixingConfigID: number;
}
