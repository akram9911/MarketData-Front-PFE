import { CorporateTermSheet } from './corporate-term-sheet.model';

export class CorporateActionDto{
    CorpActionTypeID: number;
    CurrencyID: number;
    UnderlyingSecurityIsin: string;
    NewIsin: string;
    ParityIn: number;
    ParityOut: number;
    Price: number;
    RecordDate: string;
    ExDate: string;
    PaymentDate: string;
    LastTradingDate: string;
    OptionPeriodStart: string;
    OptionPeriodEnd: string;
    SwiftCodeID: number;
    OldName: string;
    NewName: string;
    MarketCode: string;
    CentralizingAgentID: number;
    CorporateTermSheet?: CorporateTermSheet;


    public constructor(init?: Partial<CorporateActionDto>) {
      Object.assign(this, init);
      this.CorporateTermSheet = new CorporateTermSheet()

    }
}
