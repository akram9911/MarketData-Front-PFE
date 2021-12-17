import { FlatTreeControl } from "@angular/cdk/tree";
import { Component, OnInit } from "@angular/core";
import {
  MatTreeFlatDataSource,
  MatTreeFlattener,
} from "@angular/material/tree";
import { CurveRule, INPUTS, OPERATORS } from "./models/rule.model";
interface FlatNode {
  expandable: boolean;
  name: string;
  rule: CurveRule;
  level: number;
}

export const TREE_DATA = [
  {
    input: INPUTS[0],
    operator: OPERATORS[0],
    case: null,
    value: "",
    children: [
      {
        input: INPUTS[1],
        operator: OPERATORS[0],
        case: true,
        children: [
          {
            input: INPUTS[1],
            operator: OPERATORS[0],
            case: true,
          },
          {
            input: INPUTS[1],
            operator: OPERATORS[0],
            case: false,
          },
        ],
      },
      {
        input: INPUTS[1],
        operator: OPERATORS[0],
        case: false,
      },
    ],
  },
];
@Component({
  selector: "app-curve-configuration",
  templateUrl: "./curve-configuration.component.html",
  styleUrls: ["./curve-configuration.component.scss"],
})
export class CurveConfigurationComponent implements OnInit {
  rules: CurveRule[] = [];

  INPUTS = ["Currency", "Frequency", "Leg Type"];

  OPERATORS = [
    "Equals",
    "Greater than",
    "Greater than or equals",
    "Less than",
    "Less than",
  ];

  private _transformer = (node: CurveRule, level: number) => {
    return {
      expandable: !!node.children && node.children.length > 0,
      name: node.input,
      rule: node,
      level: level,
    };
  };

  treeControl = new FlatTreeControl<FlatNode>(
    (node) => node.level,
    (node) => node.expandable
  );

  treeFlattener = new MatTreeFlattener(
    this._transformer,
    (node) => node.level,
    (node) => node.expandable,
    (node) => node.children
  );

  dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

  constructor() {
    this.dataSource.data = TREE_DATA;
  }

  hasChild = (_: number, node: FlatNode) => node.expandable;

  ngOnInit(): void {}
}
