export class VersionDto{
    Id?: number;
    DocumentID:number;
    Name: string;
  
    /**
     *
     */
    public constructor(init?: Partial<VersionDto>) {
      Object.assign(this, init);
    }
  }