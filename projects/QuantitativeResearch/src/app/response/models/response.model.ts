import { IModel } from 'src/app/core/models/model';
import { User } from '../../users/models/user.model';
import { Attachment } from '../../attachment/models/attachment.model';
import { Request } from '../../request/models/request.model';

export class Response implements IModel {
    User: User;
    Attachments: Attachment[];
    Request: Request;
    ID: number;
    RowVersion: number;
    CreatedOn: Date;
    Title: string;
    Subject: string;
    RequestID: number;
    UserID: number;
    action: Action;
}

export enum Action {
    Open = 1, Modify, AssigneTo, InProgress, Reject, Resolved, Close, None 
}
