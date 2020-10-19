export class DocumentContentDto {
  Title?: string;
  Content?: string;
  Order?: number;
  IsActiveContent?:boolean;
  VersionId: number;
  DocumentId: number;
  AttachmentIds?: number[];
  TagIds?: number[];

  public constructor(init?: Partial<DocumentContentDto>) {
    Object.assign(this, init);
  }
}