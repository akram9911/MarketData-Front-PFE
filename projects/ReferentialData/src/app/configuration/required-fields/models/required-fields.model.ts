import { IModel } from 'src/app/core/models/model';
import { SwiftCode } from '../../../common/models/common-models.model';

export class RequiredFields implements IModel{
    ID: number;
    RowVersion: number;
    CreatedOn: Date;
    SwiftCodeID: number;
    SwiftCode: SwiftCode;
    NewIsin: boolean;
    ParityIn: boolean;
    ParityOut: boolean;
    Price: boolean;
    ExDate: boolean;
    LastTradingDate: boolean;
    OptionPeriodStart: boolean;
    OptionPeriodEnd: boolean;
    OldName: boolean;
    NewName: boolean;
}