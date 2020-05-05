import { IModel } from 'src/app/core/models/model';
import { ProjectType } from '../../project/models/projectType.model';

export class TicketType implements IModel {
    ID: number;
    RowVersion: number;
    CreatedOn: Date;
    Name: string;
    DisplayName: string;
}
