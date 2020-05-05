import { Navfields } from 'src/app/core/models/enums/nav-fields.enum';
import { Tables } from 'src/app/core/models/enums/tables.enum';

export class DefaultValuesConfiguration{
    ID: number;
    RowVersion: number;
    CreatedOn: Date;
    Tables: string;
    Navfields: Navfields;
    DefaultValue: string;
}
