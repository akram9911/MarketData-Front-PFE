export interface LogEntry {
  ID: number;
  ProjectName: string;
  Date: Date;
  Level: string;
  Message: string;
  CallSite: string;
  Url: string;
  StackTrace: string;
  Username: string;
  Tag: string;
}
