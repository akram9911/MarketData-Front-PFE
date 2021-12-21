export class CurveRule {
  inputOne: string;
  inputTwo: string;

  operator: string;
  value: string;

  case : boolean;
  result : boolean;
  root : boolean;
  comparaison : boolean;

  children: CurveRule[];
}

export class Input {
  name: string;
}

export class Operator {
  name: string;
  icon: string;
}

export const INPUTS = ["Currency" ,"Frequency","Leg Type"];

export const OPERATORS = [
 "Equals",
 "Greater than",
 "Greater than or equals",
 "Less than",
 "Less than",
];
