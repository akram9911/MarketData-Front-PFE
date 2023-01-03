export class ContributorDto {
  startDate: string;
  endDate: string;
  NumberOfOutputUsers: number;
  Instrument: string[];
  Operation: string[];

  public constructor(init?: Partial<ContributorDto>) {
    Object.assign(this, init);
  }
}
