export class AttachmentDto {
  Name: string;
  File: any;
  DocumentContentId: number;

  public constructor(init?: Partial<AttachmentDto>) {
    Object.assign(this, init);
  }
}
