import { IModel } from 'src/app/core/models/model';
import { ProjectType } from '../../project/models/projectType.model';

export class Project implements IModel {
    ID: number;
    RowVersion: number;
    CreatedOn: Date;
    Name: string;
    ProjectType: ProjectType;
}
