import { NotificationPreference } from "./notification-preference.model";
import { NotificationRecipient } from "./notification-recipient.model";

export class NotificationRecipientDto {
  Name: string;
  Email: string;
  NotificationPreferences: NotificationPreference[];

  public constructor(init?: Partial<NotificationRecipientDto | NotificationRecipient>) {
    Object.assign(this, init);
  }
}
