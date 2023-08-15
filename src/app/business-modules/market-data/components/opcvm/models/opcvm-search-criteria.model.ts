export class OpcvmSearchCriteria {
    Isin: string;
    ValueDate: Date;
  
    isTouched() {
      if (
        this.Isin != "" ||
        this.ValueDate != null
      ) {
        return true;
      }
      return false;
    }
  }