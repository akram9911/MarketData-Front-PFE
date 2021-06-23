export class Permission {
  Id: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
  Description: string;
  DefaultPermissionId: number;
  Exclusive: boolean;
  ProjectPermission: boolean;
  PermissionValue: number;
}
