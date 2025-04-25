export class TermSheet {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Isin: string;
  InformationDocContent: any;
  InformationDocName: string;
  BondId: number;

  constructor(filecontent: any) {
    this.InformationDocContent = filecontent;
  }
}
