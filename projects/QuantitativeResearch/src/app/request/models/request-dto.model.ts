
import {Request} from './request.model';
import { Attachment } from '../../attachment/models/attachment.model';

export class RequestDto {
    Title: string;
    Subject: string;
    EmergencyLevelID: number;
    Direction: string;
    RequestTypeID: number;
    StatusID: number;
    UserID: number;
    ProjectID: number;
    ProjectTypeID: number;
    TicketTypeID: number;
    QuantitativeResearchTypeID: number;
    AgentID: number;
    action: Action;
    Attachments: Attachment[];


    constructor(r: Request) {
        this.Title = r.Title;
        this.Subject = r.Subject;
        this.EmergencyLevelID = r.EmergencyLevelID;
        this.Direction = r.Direction;
        this.RequestTypeID = r.RequestTypeID;
        this.TicketTypeID = r.TicketTypeID;
        this.StatusID = r.StatusID;
        this.UserID = r.UserID;
        this.ProjectID = r.ProjectID;
        this.ProjectTypeID = r.ProjectTypeID;
        this.QuantitativeResearchTypeID = r.QuantitativeResearchTypeID;
        this.AgentID = r.AgentID;
        this.Attachments = r.Attachments;
    }
}

export enum Action {
    Open = 1, Modify, AssignTo, InProgress, Reject, Resolved, Close, None 
}
