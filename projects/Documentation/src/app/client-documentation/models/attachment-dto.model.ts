export class AttachmentDto {
  Name: string;
  File: Blob;
  DocumentContentId: number;

  public constructor(init?: Partial<AttachmentDto>) {
    Object.assign(this, init);
  }
}
