import { IModel } from "src/app/core/models/model";
import { Project } from '../../category/models/project.model';

export class ProjectType implements IModel {
    
    ID: number;
    RowVersion: number;
    CreatedOn: Date;
    TypeName: string;
    ProjectID: number;
    Project: Project;
}
