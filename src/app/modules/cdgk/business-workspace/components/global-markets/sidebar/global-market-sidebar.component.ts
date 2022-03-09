import { Component } from "@angular/core";
import { MenuNode } from "src/app/core/ui/models/tree.model";

@Component({
  selector: "app-gm-sidebar",
  template: `
    <app-psw-sidebar
      [dataSource]="TREE_DATA"
      title="Global Markets"
    ></app-psw-sidebar>
  `,
})
export class GlobalMarketSidebarComponent {
  errorMessage;
  sidebar = "gm-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Solutions",
      route: "",
      icon: "dashboard",
      children: [
        {
          name: "Deals Checker",
          route: "solutions/deal-checker",
          icon: "dashboard",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: null,
          areas: null,
        },
        {
          name: "Pricing",
          route: "",
          icon: "dashboard",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: null,
          areas: null,
        },
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false,
      project: null,
      areas: null,
    },
    {
      name: "Deals",
      route: "deals/home",
      icon: "folder",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false,
      project: null,
      areas: null,
    },
    {
      name: "Reporting",
      route: "",
      icon: "folder_special",
      children: [
        {
          name: "Cash Balance",
          route: "analytics/cash",
          icon: "folder_special",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: null,
          areas: null,
        },
        {
          name: "PNL Reporting",
          route: "analytics/pnl",
          icon: "folder_special",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: null,
          areas: null,
        },
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false,
      project: null,
      areas: null,
    },
    {
      name: "Pricing Data",
      route: "",
      icon: "attach_money",
      children: [
        {
          name: "Common",
          route: "analytics/curve-config",
          icon: "attach_money",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: null,
          areas: null,
        },
        {
          name: "Pricing Data Configuration",
          route: "analytics/curve-config/instrument",
          icon: "attach_money",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: null,
          areas: null,
        }
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false,
      project: null,
      areas: null,
    },
  ];
  constructor() {}

  ngOnInit(): void {}
  verifyMenus(claims): void {}
}
