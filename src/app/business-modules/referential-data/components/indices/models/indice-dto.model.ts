import { IModel } from "src/app/core/models/model";
import { Indice } from "./indice.model";
import { CompoIndice } from "./compo-indice.model";
import { List } from "lodash";
import { CompoIndiceDto } from "./compo-indice-dto.model";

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
    CompoIndiceNewest:CompoIndiceDto[];

    public constructor(init?: Partial<IndiceDto | Indice>) {
        Object.assign(this, init);
    }
}
