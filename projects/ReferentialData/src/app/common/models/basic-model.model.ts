import { AuditOperations } from 'src/app/core/models/enums/audit-operations.enum';

export class BasicModel{
    ID: number;
    RowVersion: number;
    CreatedOn: Date;
    ShortName: string;
    Description: string;
    DataSourceType : string;
}

export class BasicModelAudit{
    RowVersion: number;
    ID: number;
    CreatedDate: Date;
    AuditOperation: AuditOperations;
    UserName: string;
    CreatedOn: Date;
    ShortName: string;
    Description: string;
    DataSourceType : string;

    static describe(instance) : Array<string>{
        return Object.getOwnPropertyNames(instance)
    }
}
