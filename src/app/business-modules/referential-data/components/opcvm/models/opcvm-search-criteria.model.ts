export class OpcvmSearchCriteria {
  Isin: string;
  IssuerID: number;
  CurrencyID: number;

  isTouched() {
    if (
      this.Isin != "" ||
      this.CurrencyID != null ||
      this.IssuerID != null
    ) {
      return true;
    }
    return false;
  }
}
