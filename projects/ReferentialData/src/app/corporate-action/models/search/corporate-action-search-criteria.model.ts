import { CorporateActionDto } from './corporate-action-dto.model';

export class CorporateActionSearchCriteria{
    StartRecordDate: Date;
    EndRecordDate: Date;
    StartExDate: Date;
    EndExDate: Date;
    StartPaymentDate: Date;
    EndPaymentDate: Date;
    CorporateAction: CorporateActionDto;

    constructor(){
        this.CorporateAction = new CorporateActionDto()
    }
}