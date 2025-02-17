import { IModel } from "src/app/core/models/model";
import { NotificationPreference } from "./notification-preference.model";

export class NotificationRecipient implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
  Email: string;
  NotificationPreferences: NotificationPreference[];
}
