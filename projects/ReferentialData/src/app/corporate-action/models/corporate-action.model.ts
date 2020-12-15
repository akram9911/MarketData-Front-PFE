import { CorpActionType, Currency, SwiftCode, CentralizingAgent } from '../../common/models/common-models.model';
import { IModel } from 'src/app/core/models/model';
import { CorporateTermSheet } from './corporate-term-sheet.model';

export class CorporateAction implements IModel{
    ID: number;
    RowVersion: number;
    CreatedOn: Date;
    CorpActionTypeID: number;
    CorpActionType: CorpActionType;
    CurrencyID: number;
    Currency: Currency;
    UnderlyingSecurityIsin: string;
    NewIsin: string;
    ParityIn: number;
    ParityOut: number;
    Price: number;
    RecordDate: Date;
    ExDate: Date;
    PaymentDate: Date;
    LastTradingDate: Date;
    OptionPeriodStart: Date;
    OptionPeriodEnd: Date;
    SwiftCodeID: number;
    SwiftCode: SwiftCode;
    OldName: string;
    NewName: string;
    MarketCode: string;
    CentralizingAgentID: number;
    CentralizingAgent: CentralizingAgent;
    CorporateTermSheet: CorporateTermSheet;
    DataSourceType : string


    public constructor(init?:Partial<CorporateAction>) {
        Object.assign(this, init);
    }
}
