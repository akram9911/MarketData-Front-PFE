import { CurveType } from "src/app/business-modules/market-data/components/common/enums.enum";

export class Configuration {
  ID: number;
  RowVersion : number;
  CreatedOn : Date;
  Name: string;
}


export class Desk {
  ID: number;
  RowVersion : number;
  CreatedOn : Date;
  Name: string;
}
export class CurveConfigFolder {
  ID: number;
  RowVersion : number;
  CreatedOn : Date;
  Name: string;
}
export class Fixing {
  ID: number;
  RowVersion : number;
  CreatedOn : Date;
  Name: string;
}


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

export class SwapCurveType {
  ID: number;
  SwapConfigID: number;
  Curve: string;
  Currency: string;
  CurveTypeID: number;
  IsBasedOnCustomFixing: boolean;
  CustomFixingConfigID: number;
}
