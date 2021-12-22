
import {
  BasicServiceFactory,
  BasicTypes as ReferentialBasicTypes,
} from "projects/ReferentialData/src/app/basic/services/basic-factory";
export class CurveRule {
  inputOne: Parameter;
  inputTwo: Parameter;

  operator: string;
  value: string;

  case: boolean;
  result: boolean;
  root: boolean;
  comparaison: boolean;

  children: CurveRule[];
}

export class Parameter {
  name: string;
  model: number;
  project: string;
}

export class Operator {
  name: string;
  icon: string;
}

export const INPUTS = [
  {
    name: "Currency",
    model: ReferentialBasicTypes.Currencies,
    project: "referential",
  },
  {
    name: "Bond SubClass",
    model: ReferentialBasicTypes.BondSubClass,
    project: "referential",
  },
  {
    name: "Sector",
    model: ReferentialBasicTypes.Sectors,
    project: "referential",
  },
  {
    name: "Fixing Frequency",
    model: ReferentialBasicTypes.Frequency,
    project: "referential",
  },
  {
    name: "Leg One Frequency",
    model: ReferentialBasicTypes.Frequency,
    project: "referential",
  },
  {
    name: "Leg Two Frequency",
    model: ReferentialBasicTypes.Frequency,
    project: "referential",
  },
];

export const OPERATORS = [
  "Equals",
  "Greater than",
  "Greater than or equals",
  "Less than",
  "Less than",
];
