import { Component, OnInit } from '@angular/core';
import { MenuNode } from 'src/app/core/ui/models/tree.model';

@Component({
  selector: "app-sidebar",
  template: `
    <app-cmd-sidebar
      [dataSource]="TREE_DATA"
      title="Analytics"
    ></app-cmd-sidebar>
  `
})
export class SidebarComponent  {

  sidebar = "analytics-sidebar";
  TREE_DATA: MenuNode[] = [

    {
      name: "Pricing",
      route: "",
      icon: "corporate_fare",
      children: [{
        name: "Bond Pricer",
        route: "analytics/bond-pricer",
        icon: "corporate_fare",
        children: [],
        active: true,
        sidebar: this.sidebar,
        ext: false,

      },{
        name: "Bond Price Evolution",
        route: "analytics/bond-price-evolution",
        icon: "corporate_fare",
        children: [],
        active: true,
        sidebar: this.sidebar,
        ext: false
      },
      {
      name: "Swap Pricer",
        route: "analytics/swap-pricer",
        icon: "corporate_fare",
        children: [],
        active: true,
        sidebar: this.sidebar,
        ext: false
      }],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "PNL Analysis",
      route: "pnl-analysis",
      icon: "corporate_fare",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "PNL Simulation",
      route: "pnl-simulation",
      icon: "corporate_fare",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    }
  ];

  constructor() {}
}


