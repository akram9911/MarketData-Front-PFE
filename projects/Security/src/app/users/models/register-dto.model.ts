import { IModel } from "src/app/core/models/model";

export class RegisterDto implements IModel {
  UserName: string;
  FirstName: string;
  LastName: string;
  Password: string;
  Email: string;
  Active: boolean;
  ApplicationType: string;
}
