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

export class SeedEquityDto {
  equityCount: number;
  introductionDateStartYear: number;
  introductionDateEndYear: number;
  isinCountryCode: string;

  public constructor(init?: Partial<SeedEquityDto>) {
    Object.assign(this, init);
  }
}
