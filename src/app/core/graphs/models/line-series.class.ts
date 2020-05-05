export class Serie {
  name: string;
  series: Tick[] = [];
}

export class Tick {
  name: string | Date;
  value: number;
}
