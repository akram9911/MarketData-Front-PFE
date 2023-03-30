export class OpcvmSearchCriteria {
  Isin: string;
  IssuerID: number;
  CurrencyID: number;
  StartMaturityDate:string;
  EndMaturityDate:string;

  isTouched() {
    if (
      this.Isin != "" ||
      this.CurrencyID != null ||
      this.IssuerID != null ||
      this.StartMaturityDate != null
    ) {
      return true;
    }
    return false;
  }
}
