import { Document } from "./document.model";

export class Attachment {
  Id: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
  File: any;
  Document: Document;
}
