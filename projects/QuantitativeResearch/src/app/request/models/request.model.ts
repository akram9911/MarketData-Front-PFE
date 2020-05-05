import { IModel } from "src/app/core/models/model";
import { EmergencyLevel } from "../../emergency-level/models/emergencylevel.model";
import { RequestType } from "../../type-request/models/requestType.model";
import { User } from "../../users/models/user.model";
import { RequestStatus } from "src/app/core/models/enums/request-status.enum";
import { Attachment } from '../../attachment/models/attachment.model';

import { Response } from '../../response/models/response.model';
import { Status } from '../../status/models/status.model';
import { Project } from '../../category/models/project.model';
import { ProjectType } from '../../project/models/projectType.model';
import { QuantitativeResearchType } from '../../quantitativeResearch-type/models/quantitativeResearchType.model';
import { TicketType } from '../../ticket-type/models/ticketType.model';

export class Request implements IModel {
  Attachments: Attachment[];
  EmergencyLevel: EmergencyLevel;
  Response: Response;
  RequestType: RequestType;
  Project: Project;
  TicketType: TicketType;
  Status: Status;
  ProjectType: ProjectType;
  QuantitativeResearchType: QuantitativeResearchType;
  User: User;
  Agent: User;
  ID?: number;
  Title: string;
  Subject?: any;
  EmergencyLevelID: number;
  RequestTypeID: number;
  Direction: string;
  StatusID?: number;
  UserID?: number;
  AgentID?: number;
  ProjectID?: number;
  ProjectTypeID?: number;
  TicketTypeID?: number;
  QuantitativeResearchTypeID?: number;

  constructor() {
    this.Attachments = [];
  }
}
