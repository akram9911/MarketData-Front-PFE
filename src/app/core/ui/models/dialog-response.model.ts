export class DialogResponse{
  status : DialogResponseStatus
  message : string
}



export enum DialogResponseStatus {
  Success,
  Error,
  Info
}
