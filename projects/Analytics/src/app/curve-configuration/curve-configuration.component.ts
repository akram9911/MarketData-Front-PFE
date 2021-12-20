import { FlatTreeControl } from "@angular/cdk/tree";
import { Component, OnInit } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";
import {
  MatTreeFlatDataSource,
  MatTreeFlattener,
} from "@angular/material/tree";
import { BehaviorSubject } from "rxjs";
import { CurveRuleDatabase } from "./curve-rule-database";
import { CurveRule, INPUTS, OPERATORS } from "./models/rule.model";
class FlatNode {
  expandable: boolean;
  name: string;
  rule: CurveRule;
  level: number;
}

@Component({
  selector: "app-curve-configuration",
  templateUrl: "./curve-configuration.component.html",
  styleUrls: ["./curve-configuration.component.scss"],
})
export class CurveConfigurationComponent implements OnInit {
  rules: CurveRule[] = [];
  flatNodeMap = new Map<FlatNode, CurveRule>();
  private _transformer = (node: CurveRule, level: number) => {
    const flatNode = new FlatNode();
    flatNode.rule = node;
    flatNode.level = level;
    flatNode.expandable = !!node.children?.length;
    this.flatNodeMap.set(flatNode, node);
    return flatNode;
  };/*
  private _transformer = (node: CurveRule, level: number) => {
    return {
      expandable: !!node.children && node.children.length > 0,
      name: node.input,

      level: level,
    };
  }; */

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


  constructor(
    private snackbar: MatSnackBar,
    private _database: CurveRuleDatabase
  ) {
    _database.dataChange.subscribe((data) => {
      this.dataSource.data = data;
    });
  }

  hasChild = (_: number, node: FlatNode) => node.expandable;

  addBranchement(node): void {
    const parentNode = this.flatNodeMap.get(node);
    this._database.insertItem(parentNode!, '');
    this.treeControl.expand(node);
    /* if (rule.children.length == 0) {
      rule.children = [
        {
          input: INPUTS[1],
          operator: OPERATORS[0],
          case: false,
          value: "",
          result: false,
          root: false,
        },
        {
          input: INPUTS[1],
          operator: OPERATORS[0],
          case: false,
          value: "",
          result: false,
          root: false,
        },
      ];
      this.dataChange.next(this.data);
    } else {
      this.snackbar.open("You can't add more than 2 case for this node !");
    } */
  }

  ngOnInit(): void {}
}
