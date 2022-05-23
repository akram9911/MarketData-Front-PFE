export class CurveTenorConfig {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  CurveType: string;
  Currency: string;
  TenorConfigs: TenorConfig[];
}

export class TenorConfig {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Tenor: string;
  CurveTenorConfigs: CurveTenorConfig[];
}

export class TenorDescription {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  Name: string;
}
