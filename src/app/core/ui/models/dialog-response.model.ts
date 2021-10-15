export class DialogResponse {
  status: DialogResponseStatus;
  message: string;
  callbackObject: any;
  id: number;
  resultObject?: any;
}

export enum DialogResponseStatus {
  Success,
  Error,
  Info,
  Cancel,
  EditCallback,
  DeleteCallback,
}
