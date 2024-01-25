import {
  Indexation,
  Frequency,
  Mode,
} from "../../components/common/models/common-models.model";
import { IModel } from "src/app/core/models/model";

export class BondCashFlows implements IModel {
  ID: number;
  RowVersion: number;
  CreatedOn: Date;
  RemainingNominal: number;
  ReimbursedNominal: number;
  FixStart: Date;
  FixEnd: Date;
  IndexationRateId: number;
  IndexationRate: Indexation;
  Floor: number;
  Cap: number;
  AdditiveMargin: number;
  MultiplicativeMargin: number;
  PeriodStart: Date;
  PeriodEnd: Date;
  EffectiveRate: number;
  InterestCashFlow: number;
  RedemptionCashFlow: number;
  PaymentDate: Date;
  ModeID: number;
  Mode: Mode;
  BondID: number;
  ResetFrequencyID: number;
  ResetFrequency: Frequency;
  TotalCashFlow: number;

  public constructor(init?: Partial<BondCashFlows>) {
    Object.assign(this, init);
  }
}

export class BondCashFlowsDto {
  RemainingNominal: number;
  ReimbursedNominal: number;
  FixStart: string;
  FixEnd: string;
  IndexationRateId: number;
  Floor: number;
  Cap: number;
  AdditiveMargin: number;
  MultiplicativeMargin: number;
  PeriodStart: string;
  PeriodEnd: string;
  EffectiveRate: number;
  InterestCashFlow: number;
  RedemptionCashFlow: number;
  PaymentDate: string;
  ModeID: number;
  BondID: number;
  ResetFrequencyID: number;
  public constructor(init?: Partial<BondCashFlowsDto>) {
    Object.assign(this, init);
  }
}
