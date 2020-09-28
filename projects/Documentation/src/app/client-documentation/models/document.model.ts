import { Category } from "../../documentation-categories/models/category.model";
import { Tag } from "../../documentation-tags/models/tag.model";
import { Version } from '../../documentation-version/models/version.model';
import { Attachment } from './attachment.model';

export class Document {
  Id: number;
  RowVersion: number;
  CreatedOn: Date;
  Title: string;
  Content: string;
  Order: number;
  ParentID: number;
  Parent: Document;
  IsDraft:boolean;
  CategoryID: number;
  Category: Category;
  Tags: Tag[] = [];
  Attachments: Attachment[] = [];
  Versions: Version[] = [];
}
