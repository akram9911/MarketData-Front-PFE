import { IModel } from 'src/app/core/models/model';
import { ProjectType } from '../../Project/models/projectType.model';

export class Faq implements IModel {
    ID: number;
    RowVersion: number;
    CreatedOn: Date;
    Subject: string;
    Content: string;
    ProjectTypeID: number;
    ProjectType: ProjectType;
}
