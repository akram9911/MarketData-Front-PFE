import { Component } from "@angular/core";
import { MenuNode } from "src/app/core/ui/models/tree.model";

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
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false,
    },
  ];
  constructor() {}
}
