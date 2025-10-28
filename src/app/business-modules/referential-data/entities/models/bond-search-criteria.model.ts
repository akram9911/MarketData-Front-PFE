import { BondDto } from "./bond-dto.model";

export class BondSearchCriteria {
  StartMaturityDate: Date;
  EndMaturityDate: Date;
  CreatedOnStart: Date;
  CreatedOnEnd: Date;
  IsFloating: boolean;
  IsCallable: boolean;
  IsPuttable: boolean;
  IsPerpetual: boolean;
  IsConvertible: boolean;
  IsValid: boolean;
  Bond: BondDto;

  constructor() {
    this.Bond = new BondDto();
  }

  isTouched() {
    if (
      this.Bond.Isin != "" ||
      this.Bond.CurrencyID != null ||
      this.Bond.IssuerID != null ||
      this.Bond.ValidationStatusID != null ||
      this.Bond.BondSubClassID != null ||
      this.StartMaturityDate != null
    ) {
      return true;
    }
    return false;
  }
}
