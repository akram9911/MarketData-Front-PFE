import { Category } from "../../documentation-categories/models/category.model";
import { Tag } from "../../documentation-tags/models/tag.model";
import { DocumentContent } from "./document-content.model";

export class Document {
  Id: number;
  RowVersion: number;
  CreatedOn: Date;
  ParentID: number;
  Parent: Document;
  IsDraft: boolean;
  CategoryID: number;
  CreatedBy: string;
  ModifiedBy: string;
  Category: Category;
  DocumentContents: DocumentContent[] = [];
}
