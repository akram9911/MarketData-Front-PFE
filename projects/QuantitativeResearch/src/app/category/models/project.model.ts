import { IModel } from 'src/app/core/models/model';
import { ProjectType } from '../../Project/models/projectType.model';

export class Project implements IModel {
    ID: number;
    RowVersion: number;
    CreatedOn: Date;
    Name: string;
    ProjectType: ProjectType;
}
