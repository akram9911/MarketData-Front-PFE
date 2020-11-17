import { Component, OnInit } from "@angular/core";
import { MatTreeFlatDataSource, MatTreeFlattener } from "@angular/material";
import { FlatTreeControl } from "@angular/cdk/tree";
import { MenuNode, FlatNode } from "src/app/core/ui/models/tree.model";
import { Router } from "@angular/router";

@Component({
  selector: "app-sidebar",
  template: `
    <app-cmd-sidebar [dataSource]="TREE_DATA" title="Deals"></app-cmd-sidebar>
  `
})
export class SidebarComponent {
  sidebar = "deals-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Dashboard",
      route: "deals/home",
      icon: "dashboard",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Bond",
      route: "deals/bonds",
      icon: "attach_money",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Equity",
      route: "deals/equity",
      icon: "attach_money",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Fx Spot",
      route: "deals/fxspots",
      icon: "attach_money",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Fx Forward",
      route: "deals/fxforwards",
      icon: "attach_money",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Swaps",
      route: "deals/swaps",
      icon: "attach_money",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Repos",
      route: "deals/repos",
      icon: "attach_money",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Interbank",
      route: "deals/iams",
      icon: "attach_money",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Mock Data",
      route: "deals/seed",
      icon: "cogs",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Jobs Management",
      route: "deals/jobs",
      icon: "attach_money",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "FAQ",
      route: "deals/help",
      icon: "help",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    }
  ];
  constructor() {}
}
