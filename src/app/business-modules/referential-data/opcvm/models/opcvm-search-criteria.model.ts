import { Opcvm } from "./opcvm.model";

export class OpcvmSearchCriteria {
  Opcvm: Opcvm;

  constructor() {
    this.Opcvm = new Opcvm();
  }

  isTouched() {
    if (
      this.Opcvm.Isin != "" ||
      this.Opcvm.CurrencyID != null ||
      this.Opcvm.IssuerID != null
    ) {
      return true;
    }
    return false;
  }
}
