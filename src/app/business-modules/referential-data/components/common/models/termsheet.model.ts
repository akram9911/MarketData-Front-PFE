export class TermSheet {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Isin: string;
  InformationDocContent: any;
  InformationDocName: string;

  constructor(filecontent: any) {
    this.InformationDocContent = filecontent;
  }
}
