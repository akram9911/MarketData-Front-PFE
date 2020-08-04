export class SeedDto {
  bondCount: number;
  issueDateYearStart: number;
  issueDateYearEnd: number;
  maturityStartStepByYear: number;
  maturityEndStepByYear: number;

  public constructor(init?: Partial<SeedDto>) {
    Object.assign(this, init);
  }
}
