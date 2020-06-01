import { Category } from "../../documentation-categories/models/category.model";
import { Tag } from "../../documentation-tags/models/tag.model";

export class Document {
  Id: number;
  RowVersion: number;
  CreatedOn: Date;
  Title: string;
  Content: string;
  Order: number;
  ParentID: number;
  Parent: Document;
  CategoryId: number;
  Category: Category;
  Tags: Tag[] = [];
}
