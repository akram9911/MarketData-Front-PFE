import { IModel } from "src/app/core/models/model";


export class RequestSearch implements IModel {
    Title: string;
    RequestTypeID: number;
    EmergencyLevelID: number;
    TicketTypeID: number;
    Direction: string;
    StatusID: number;
    UserID: number;
    AgentID: number;


}
