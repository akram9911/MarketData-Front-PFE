import { IModel } from "src/app/core/models/model";

export class SecurityClaimData implements IModel {
  RowVersion: number;
  CreatedOn: Date;
  Id: number;
  Key: string;
  Value: string;
  Description: string;
}

export class SecurityClaimDataDto {
  Key: string;
  Value: string;
  Description: string;
}
