import { IModel } from "src/app/core/models/model";
import { Indice } from "./indice.model";

export class IndiceDto implements IModel {
    Isin: string= null;
    ReutersCode: string= null;
    Ticker: string= null;
    CodeMnemonique: string= null;
    Name: string= null;
    LongName: string= null;
    ZoneGeographique: string= null;
    Gestionnaire: string= null;
    Superviseur: string= null;
    ValeurBase: number= null;
    FacteurPlafonnement: number= null;
    CurrencyID: number= null;
    QuotationModeID: number= null;
    MarketTypeID: number= null;
    StockExchangeID: number= null;
    FrequenceRevisionID: number= null;
    TypeIndiceID: number= null;
    NatureIndiceID: number= null;
    SecteurIndiceID:number=null;
    IndiceSousJacentID:number=null;
    IndiceSegmentationID:number=null;
    IsValid = false;

    public constructor(init?: Partial<IndiceDto | Indice>) {
        Object.assign(this, init);
    }
}
