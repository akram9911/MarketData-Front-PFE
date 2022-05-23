import { IModel } from "src/app/core/models/model";
import { DealsJob } from "./deals-job.model";

export class DealsJobHistory implements IModel {
  Exception: string;
  IdJob: number;
  Job: DealsJob;
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  StartDate: Date;
  EndDate: Date;
  PeriodMinutes: string;
  ExceptionOccured : string
}
