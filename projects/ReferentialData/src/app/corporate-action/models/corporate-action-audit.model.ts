import { IModelAudit } from 'src/app/core/models/model-audit';

export class CorporateActionAudit implements IModelAudit{
    CorporateActionAuditID: number;
    RowVersion: number;
    ID: number;
    CreatedDate: Date;
    AuditOperation: string;
    UserName: string;
    CreatedOn: Date;
    CorpActionTypeID: number;
    CurrencyID: number;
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
    OldName: string;
    NewName: string;
    MarketCode: string;
    CentralizingAgentID: number;
}