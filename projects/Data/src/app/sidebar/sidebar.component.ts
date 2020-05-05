import { Component } from "@angular/core";
import { MenuNode } from "src/app/core/ui/models/tree.model";
import { InternalCurveType } from 'projects/MarketData/src/app/common/enums.enum';

@Component({
  selector: "app-sidebar",
  template: `
    <app-cmd-sidebar
      [dataSource]="TREE_DATA"
      title="Data"
      [backButton]="false"
      [fa]="true"
    ></app-cmd-sidebar>
  `
})
export class SidebarComponent {
  constructor() {}

  TREE_DATA: MenuNode[] = [
    {
      name: "Referential Data",
      route: "ref-data/home",
      sidebar: "ref-data-sidebar",
      icon: "fa-lg fa fa-file-invoice-dollar",
      ext: false,
      children: [],
      active: true,
    },
    {
      name: "Market Data",
      route: "market-data/home",
      sidebar: "market-data-sidebar",
      icon: "fa-lg fa fa-landmark",
      ext: false,
      children: [],
      active: true
    },
    {
      name: "Pricing Data",
      route: "pricing-data/home",
      sidebar: "pricing-data-sidebar",
      icon: "fa-lg fa fa-chart-line",
      ext: false,
      children: [],
      active: true
    },
    {
      name: "Deals",
      route: "deals/home",
      sidebar: "deals-sidebar",
      icon: "fa-lg fa fa-handshake",
      ext: false,
      children: [],
      active: true
    }
  ];
}
