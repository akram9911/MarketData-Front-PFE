import { DocumentContent } from './document-content.model';

export class Attachment {
  Id: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
  File: any;
  DocumentContent: DocumentContent;
}
