import { Component, OnInit, Input, AfterViewChecked, AfterViewInit } from "@angular/core";
import { MenuNode } from "src/app/core/ui/models/tree.model";
import { Router } from "@angular/router";
import { FlatTreeControl } from "@angular/cdk/tree";
import {
  MatTreeFlatDataSource,
  MatTreeFlattener,
} from "@angular/material/tree";

@Component({
  selector: "app-psw-sidebar",
  templateUrl: "./psw-sidebar.component.html",
  styleUrls: ["./psw-sidebar.component.scss"],
})
export class PswSidebarComponent implements OnInit  {
  @Input() dataSource: MenuNode[] = [];
  @Input() title = "";
  @Input() backButton = true;
  @Input() fa = false;
  @Input() tag = null
  @Input() tagLevel = null

  currentUrl

  ngOnInit() {

    /*
    this.dataSource.map(x => {
      x.children = x.children.filter(c => c.active);
    });
    this.dataSource = this.dataSource.filter(x => x.active); */

    this.treeData.data = this.dataSource;
  }

  navigateHome() {
    this.router.navigateByUrl("data/home(sidebar:data-sidebar)");
  }

  private _transformer = (node: MenuNode, level: number) => {
    return {
      expandable: !!node.children && node.children.length > 0,
      name: node.name,
      level: level,
      node,
    };
  };

  treeControl = new FlatTreeControl<FlatMenuNode>(
    (node) => node.level,
    (node) => node.expandable,
  );

  treeFlattener = new MatTreeFlattener(
    this._transformer,
    (node) => node.level,
    (node) => node.expandable,
    (node) => node.children
  );

  treeData = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

  constructor(private router: Router) {
  }

  hasChild = (_: number, node: FlatMenuNode) => node.expandable;
}

export class FlatMenuNode {
  expandable: boolean;
  name: string;
  level: number;
  node: MenuNode;
}
