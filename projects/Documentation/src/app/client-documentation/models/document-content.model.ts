import { Version } from '../../documentation-version/models/version.model';
import { Attachment } from './attachment.model';
import { Document } from './document.model';

export class DocumentContent {
  Id: number;
  RowVersion?: number;
  CreatedOn?: Date;
  Content?: string;
  Order?: number;
  IsDraft?:boolean;
  IsActiveContent?:boolean;
  Attachments?: Attachment[] = [];
  VersionID?: number;
  Version?: Version;
  DocumentID?: number;
  Document?: Document;
}