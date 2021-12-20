import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { CurveRule, INPUTS, OPERATORS } from "./models/rule.model";
export const TREE_DATA = [
  {
    input: INPUTS[0],
    operator: OPERATORS[0],
    case: null,
    value: "",
    result: false,
    root: true,
    children: [
      {
        input: INPUTS[1],
        operator: OPERATORS[0],
        case: true,
        value: "",
        result: false,
        root: false,
        children: [
          {
            input: INPUTS[1],
            operator: OPERATORS[0],
            case: true,
            value: "",
            result: false,
            root: false,
            children: [],
          },
          {
            input: INPUTS[1],
            operator: OPERATORS[0],
            case: false,
            value: "",
            result: false,
            root: false,
            children: [],
          },
        ],
      },
      {
        input: INPUTS[1],
        operator: OPERATORS[0],
        case: false,
        value: "",
        result: false,
        root: false,
        children: [],
      },
    ],
  },
];
@Injectable({
  providedIn :'root'
})
export class CurveRuleDatabase {
  dataChange = new BehaviorSubject<CurveRule[]>([]);

  get data(): CurveRule[] {
    return this.dataChange.value;
  }

  constructor() {
    this.initialize();
  }

  initialize() {
    // Build the tree nodes from Json object. The result is a list of `CurveRule` with nested
    //     file node as children.
    const data = TREE_DATA;
    // Notify the change.
    this.dataChange.next(data);
  }



  insertItem(parent: CurveRule, name: string) {
    if (parent.children) {
      parent.children = [
        {
          input: INPUTS[1],
          operator: OPERATORS[0],
          case: true,
          value: "",
          result: false,
          root: false,
          children: [],
        },
        {
          input: INPUTS[1],
          operator: OPERATORS[0],
          case: false,
          value: "",
          result: false,
          root: false,
          children: [],
        },
      ];
      this.dataChange.next(this.data);
    }
  }

  /* updateItem(node: CurveRule, name: string) {
    node.item = name;
    this.dataChange.next(this.data);
  } */
}
