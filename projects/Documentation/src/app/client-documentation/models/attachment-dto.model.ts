export class AttachmentDto {
  Name: string;
  File: any;
  DocumentId: number;

  public constructor(init?: Partial<AttachmentDto>) {
    Object.assign(this, init);
  }
}
