export class  DocumentDto {
  Order: number;
  ParentId: number;
  CategoryId: number;
  IsDraft:boolean;

  public constructor(init?: Partial<DocumentDto>) {
    Object.assign(this, init);
  }
}
