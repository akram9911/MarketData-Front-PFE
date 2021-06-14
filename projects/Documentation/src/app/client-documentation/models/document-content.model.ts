import { Tag } from "../../documentation-tags/models/tag.model";
import { Version } from "../../documentation-version/models/version.model";
import { Attachment } from "./attachment.model";
import { Document } from "./document.model";

export class DocumentContent {
  Id: number;
  RowVersion?: number;
  CreatedOn?: Date;
  Content?: string;
  Title?: string;
  Order?: number;
  Tags?: Tag[] = [];
  IsActiveContent?: boolean;
  Attachments?: Attachment[] = [];
  VersionID?: number;
  Version?: Version;
  DocumentID?: number;
  Document?: Document;

  public constructor(init?: Partial<DocumentContent>) {
    Object.assign(this, init);
  }
}
