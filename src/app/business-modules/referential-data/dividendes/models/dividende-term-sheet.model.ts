import { IModel } from "src/app/core/models/model";

export class DividendeTermSheet implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Isin: string;
  InformationDocContent: Blob;
  InformationDocName: string;
  DividendeId: number;

  constructor(filecontent: any) {
    this.InformationDocContent = filecontent;
  }
}
