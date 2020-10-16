import { Component, OnInit } from '@angular/core';
import { MenuNode } from 'src/app/core/ui/models/tree.model';

@Component({
  selector: "app-sidebar",
  template: `
    <app-cmd-sidebar
      [dataSource]="TREE_DATA"
      title="Solutions"
    ></app-cmd-sidebar>
  `
})
export class SolutionsSidebarComponent  {

  sidebar = "solutions-sidebar";
  TREE_DATA: MenuNode[] = [

    {
      name: "Global Markets",
      route: "",
      icon: "corporate_fare",
      children: [
        {
          name: "Reporting validation",
          route: "solutions/repoting-validation",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Portfolio simulation",
          route: "solutions/portfolio-simulation",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        }, {
          name: "Deal Checker",
          route: "solutions/deal-checker",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "DGGR",
      route: "",
      icon: "add_circle",
      children: [
        {
          name: "CapVar",
          route: "solutions/capvar",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Simulator",
          route: "solutions/simulator",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },

    {
      name: "Securities Services",
      route: "",
      icon: "business_center",
      children: [
        {
          name: "Origination",
          route: "solutions/origination",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Balance",
          route: "solutions/balance",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
  ];

  constructor() {}
}


