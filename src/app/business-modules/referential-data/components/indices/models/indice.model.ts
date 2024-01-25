
import { IModel } from "src/app/core/models/model";
import { Currency, Frequency, MarketType, QuotationMode, StockExchange } from "../../../common/models/common-models.model";
import { IndiceSegmentation, NatureIndice, SecteurIndice, TypeIndice } from "./common.model";


export class Indice implements IModel {
  ID: number;
  Isin :string;
  ReutersCode:string;
  Currency:Currency;
  CurrencyID:number;
  Ticker:string;
  CodeMnemonique:string;
  Name: String;
  LongName:string;
  ZoneGeographique: string;
  IndiceSousJacent: Indice;
  IndiceSousJacentID:number;
  SecteurIndice:SecteurIndice;
  SecteurIndiceID:number;
  ValeurBase:number;
  TypeIndice:TypeIndice;
  TypeIndiceID:number;
  NatureIndice:NatureIndice;
  NatureIndiceID:number;
  MarketType:MarketType;
  MarketTypeID:number;
  StockExchange:StockExchange;
  StockExchangeID:number;
  Gestionnaire:string;
  FacteurPlafonnement:number;
  QuotationMode: QuotationMode;
  QuotationModeID:number;
  FrequenceRevision:Frequency;
  FrequenceRevisionID:number;
  Superviseur:string;
  IndiceSegmentationID:number;
  IndiceSegmentation:IndiceSegmentation;

}
