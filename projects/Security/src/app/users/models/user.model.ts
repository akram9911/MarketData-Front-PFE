import { IModel } from 'src/app/core/models/model';

export class User implements IModel{
  Id: number;
  RowVersion: number;
  CreatedOn: Date;
  Active: boolean;
  UserName: string;
  FirstName: string;
  LastName: string;
  Email : string;
  ApplicationType: ApplicationType;
}


export enum ApplicationType {
  PlatformWeb = 1 ,
  Api,
  Addin
}

export const ApplicationTypeMap = new Map<number , string>([
  [ApplicationType.PlatformWeb , "PlatformWeb"],
  [ApplicationType.Addin , "Addin"],
  [ApplicationType.Api , "Api"],
])
