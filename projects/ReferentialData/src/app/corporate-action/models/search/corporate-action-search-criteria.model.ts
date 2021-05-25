import { CorporateActionDto } from "./corporate-action-dto.model";

export class CorporateActionSearchCriteria {
  StartRecordDate: Date;
  EndRecordDate: Date;
  StartExDate: Date;
  EndExDate: Date;
  StartPaymentDate: Date;
  EndPaymentDate: Date;
  CorporateAction: CorporateActionDto;

  constructor() {
    this.CorporateAction = new CorporateActionDto();
  }

  isTouched() {
    if (
      this.CorporateAction.UnderlyingSecurityIsin != "" ||
      this.CorporateAction.NewIsin != null ||
      this.CorporateAction.CurrencyID != null ||
      this.CorporateAction.SwiftCodeID != null ||
      this.CorporateAction.CorpActionTypeID != null ||
      this.StartRecordDate != null ||
      this.EndRecordDate != null ||
      this.StartExDate != null ||
      this.EndExDate != null ||
      this.StartPaymentDate != null ||
      this.EndPaymentDate != null
    ) {
      return true;
    }
    return false;
  }
}
