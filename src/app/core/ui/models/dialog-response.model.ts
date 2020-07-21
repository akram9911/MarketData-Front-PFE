export class DialogResponse{
  status : DialogResponseStatus
  message : string
  callbackObject : any
}



export enum DialogResponseStatus {
  Success,
  Error,
  Info,
  Cancel,
  EditCallback,
  DeleteCallback
}
