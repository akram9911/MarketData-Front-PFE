import { Category } from "../../documentation-categories/models/category.model";
import { Tag } from "../../documentation-tags/models/tag.model";
import { DocumentContent } from './document-content.model';

export class Document {
  Id: number;
  RowVersion: number;
  CreatedOn: Date;
  Title: string;
  ParentID: number;
  Parent: Document;
  CategoryID: number;
  Category: Category;
  Tags: Tag[] = [];
  DocumentContents: DocumentContent[] = [];
}