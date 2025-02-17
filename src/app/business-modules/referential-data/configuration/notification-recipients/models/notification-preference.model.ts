import { IModel } from "src/app/core/models/model";

export class NotificationPreference implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  NotificationType: string;
}
