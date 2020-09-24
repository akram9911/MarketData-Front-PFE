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
      name: "Pricer",
      route: "analytics/bond-pricer",
      icon: "corporate_fare",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    }
  ];

  constructor() {}
}


