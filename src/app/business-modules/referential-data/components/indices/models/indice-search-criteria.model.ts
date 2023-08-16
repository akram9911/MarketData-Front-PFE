import { IndiceDto } from "./indice-dto.model";


export class IndiceSearchCriteria {

  Gestionnaire:string;
 Superviseur :string;
  IndiceIsins :string;
 ReutersCode :string;

  Indice :IndiceDto;

  constructor() {
    this.Indice = new IndiceDto();
  }

  isTouched() {
    if (
      this.Indice.Isin != "" ||
      this.Indice.CodeMnemonique != null ||
      this.Indice.Gestionnaire != null ||
      this.Indice.QuotationModeID != null ||
      this.Indice.Superviseur != null
    ) {
      return true;
    }
    return false;
  }
}
