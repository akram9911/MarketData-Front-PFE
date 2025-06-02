import { IModel } from "src/app/core/models/model";

export class EquityTermSheet implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Isin: string;
  InformationDocContent: Blob;
  InformationDocName: string;
  EquityId: number;

  constructor(filecontent: any) {
    this.InformationDocContent = filecontent;
  }
}
