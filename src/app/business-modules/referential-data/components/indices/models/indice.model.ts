
import { IModel } from "src/app/core/models/model";
import { Currency, Frequency, MarketType, QuotationMode, StockExchange } from "../../common/models/common-models.model";
import { NatureIndice, SecteurIndice, TypeIndice } from "./common.model";


export class Indice implements IModel {
  ID: number;
  Isin :string;
  ReutersCode:string;
  Devise:Currency;
  Ticker:string;
  CodeMnemonique:string;
  Name: String;
  LongName:string;
  ZoneGeographique: string;
  IndiceSousJacent: Indice;
  Secteur:SecteurIndice;
  ValeurBase:number;
  TypeIndice:TypeIndice;
  NatureIndice:NatureIndice;
  TypeMarche:MarketType;
  PlaceFinanciere:StockExchange;
  Gestionnaire:string;
  FacteurPlafonnement:number;
  QuotationMode: QuotationMode;
  FrequenceRevision:Frequency;
  Superviseur:string;
}
