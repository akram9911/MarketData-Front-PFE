import { Category } from "../../documentation-categories/models/category.model";
import { Tag } from "../../documentation-tags/models/tag.model";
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
  CategoryID: number;
  Category: Category;
  Tags: Tag[] = [];
  Attachments: Attachment[] = [];
}
