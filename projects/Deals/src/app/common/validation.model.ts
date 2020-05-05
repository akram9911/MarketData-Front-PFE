import { Folder } from '../common/basic.model';

export class Validation {
    ID: number;
    RowVersion: number;
    CreatedOn: Date;
    Message: string;
    EntityName: string;
    Folder : Folder;
    KplusId: number;
}