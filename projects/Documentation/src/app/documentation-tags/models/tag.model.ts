export class Tag {
  Id: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;

  /**
   *
   */
  constructor(name?: string) {
    this.Name = name;
  }
}
