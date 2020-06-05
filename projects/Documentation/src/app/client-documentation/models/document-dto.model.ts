export class DocumentDto {
  Title: string;
  Content: string;
  Order: number;
  ParentId: number;
  CategoryId: number;
  TagIds: number[];

  public constructor(init?: Partial<DocumentDto>) {
    Object.assign(this, init);
  }
}
