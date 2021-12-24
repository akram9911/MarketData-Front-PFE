export class Cash {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;

  DealId: number;
  DealType: number;
  OperationDate: Date;
  CashFlowDate: Date;
  CashFlowType: number;
  InitialCashFlow: number;
  CumulatedFunding: number;
  FundingCost: number;
  Currency: number;
  Folder: string;
}
