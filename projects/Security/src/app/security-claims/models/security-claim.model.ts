import { IModel } from "src/app/core/models/model";
import {
  ClaimProject,
  ClaimArea,
  ClaimOperation,
} from "../../claims/models/claim.model";
import { SecurityClaimData } from "./security-claim-data.model";

export class SecurityClaim implements IModel {
  Id: number;
  RowVersion: number;
  CreatedOn: Date;
  Datas: SecurityClaimData[];
  ClaimProjectID: number;
  ClaimProject: ClaimProject;
  ClaimAreaID: number;
  ClaimArea: ClaimArea;
  ClaimOperationID: number;
  ClaimOperation: ClaimOperation;
}

export class SecurityClaimDto {
  ClaimProjectID: number;
  ClaimAreaID: number;
  ClaimOperationID: number;
}
