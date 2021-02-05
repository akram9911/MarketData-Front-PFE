import { Component, OnInit } from "@angular/core";
import { MatTreeFlatDataSource, MatTreeFlattener } from "@angular/material";
import { FlatTreeControl } from "@angular/cdk/tree";
import { MenuNode, FlatNode } from "src/app/core/ui/models/tree.model";
import { Router } from "@angular/router";

@Component({
  selector: "app-sidebar",
  template: `
    <app-cmd-sidebar
      [dataSource]="TREE_DATA"
      title="Documentation"
    ></app-cmd-sidebar>
  `,
})
export class SidebarComponent {
  sidebar = "documentation-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Overview",
      active: true,
      ext: false,
      sidebar: this.sidebar,
      icon: "dashboard",
      route: "documentation",
      children: [],
    },
    {
      name: "Client Documentation",
      route: "",
      icon: "description",
      children: [
        {
          name: "Documents",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          icon: "add",
          route: "documentation/docs",
          children: [],
        },
        {
          name: "Categories",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          icon: "add",
          route: "documentation/categories",
          children: [],
        },
        {
          name: "Tags",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          icon: "add",
          route: "documentation/tags",
          children: [],
        },
        {
          name: "Versions",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          icon: "add",
          route: "documentation/version",
          children: [],
        },
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false,
    },
  ];
  constructor() {}
}
