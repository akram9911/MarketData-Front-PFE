export class DocumentContentDto {
    Content: string;
    Order?: number;
    VersionId: number;
    DocumentId: number;
    IsDraft:boolean;
    IsActiveContent:boolean;
    AttachmentIds?: number[];
  
    public constructor(init?: Partial<DocumentContentDto>) {
      Object.assign(this, init);
    }
  }