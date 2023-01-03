export class GenerlaInfoErrorSearchCriteria {
  startDate: Date;
  endDate: Date;
  errorTypes: ErrorTypes;
}

export enum ErrorTypes {
  UnknownException = 1,
  IdNotFoundException,
  NoElementFoundException,
  CanNotBeDeletedException,
  DateTimeFormatException,
  BadRequestException,
  TaskCanceledBusinessException,
  BusinessException,
}
