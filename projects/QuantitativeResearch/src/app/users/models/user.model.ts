import { IModel } from "src/app/core/models/model";
import { RequestType } from '../../type-request/models/requestType.model';
import { Role } from '../../role/models/role.model';

export class User implements IModel {
  ID: number;
  CreatedOn: Date;
  Login: string;
  Email: string;
  Password: string;
  FirstName: string;
  LastName: string;
  ApplicationType: number;
  IsActif: boolean;
  Role: Role;
  RequestType: RequestType;
  RequestTypeID: number;
  RoleID: number;
}
