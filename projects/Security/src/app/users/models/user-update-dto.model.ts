import { ApplicationType } from "./user.model";

export class UserUpdateDto {
  Active: boolean;
  UserName: string;
  FirstName: string;
  LastName: string;
  Email: string;
  ApplicationType: ApplicationType;
}
