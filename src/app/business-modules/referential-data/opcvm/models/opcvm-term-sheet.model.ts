import { IModel } from "src/app/core/models/model";

export class OpcvmTermSheet implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Isin: string;
  InformationDocContent: Blob;
  InformationDocName: string;
  OpcvmId: number;

  constructor(filecontent: any) {
    this.InformationDocContent = filecontent;
  }
}
