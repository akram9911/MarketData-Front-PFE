import { IModel } from "src/app/core/models/model";
import { Project } from '../../category/models/project.model';
import { User } from '../../users/models/user.model';

export class Role implements IModel {
    
    ID: number;
    RowVersion: number;
    CreatedOn: Date;
    Name: string;
    User: User;
    DisplayName: string;
}
