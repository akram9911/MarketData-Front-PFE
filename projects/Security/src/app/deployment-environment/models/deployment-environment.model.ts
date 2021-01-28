import { ClaimProject } from "../../claims/models/claim.model";

export interface DeploymentEnvironment {
  Id: number;
  Name: string;
  ShortName: string;
  PlatformEnvironmentEndPoints: PlatformEnvironmentEndpoint[];
  RowVersion: number;
  CreatedOn: Date;
}

export interface PlatformEnvironmentEndpoint {
  Id: number;
  PlatformEnvironmentId: number;
  UrlEndPoint: string;
  ProjectId: number;
  Project: ClaimProject;
  RowVersion: number;
  CreatedOn: Date;
}
