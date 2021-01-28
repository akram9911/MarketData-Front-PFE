import { Component, OnInit } from "@angular/core";
import { MatTreeFlatDataSource, MatTreeFlattener } from "@angular/material";
import { FlatTreeControl } from "@angular/cdk/tree";
import { MenuNode, FlatNode } from "src/app/core/ui/models/tree.model";
import { Router } from "@angular/router";
import { ClaimCategory } from "../claims/models/claim-category.enum";


@Component({
  selector: "app-sidebar",
  template : ` <app-cmd-sidebar [dataSource]="TREE_DATA" title="Security" [backButton]="false"></app-cmd-sidebar>`
})
export class SidebarComponent  {
  sidebar = "security-sidebar"
 TREE_DATA: MenuNode[] = [
  {
    name: "Users",
    route: "security/users",
    icon: "person",
    children: [],
    active: true,
    ext: false,
    sidebar: this.sidebar
  },
  {
    name: "Roles",
    route: "security/roles",
    icon: "perm_contact_calendar",
    children: [],
    active: true,
    ext: false,
    sidebar: this.sidebar
  },
  {
    name: "Addins",
    route: "security/addins",
    icon: "extension",
    children: [],
    active: true,
    ext: false,
    sidebar: this.sidebar
  },
  {
    name: "Claims",
    route: "",
    icon: "security",
    children: [
      {
        name: "Projects",
        route: "security/claims/" + ClaimCategory.Project,
        icon: "keyboard_arrow_right",
        active: true,
        ext: false,
        sidebar: this.sidebar
      },
      {
        name: "Areas",
        route: "security/claims/" + ClaimCategory.Area,
        icon: "keyboard_arrow_right",
        active: true,
        ext: false,
        sidebar: this.sidebar
      },
      {
        name: "Operations",
        route: "security/claims/" + ClaimCategory.Operation,
        icon: "keyboard_arrow_right",
        active: true,
        ext: false,
        sidebar: this.sidebar
      }

    ],
    active: true,
    ext: false,
    sidebar: this.sidebar
  },
  {
    name: "Security Claims",
    route: "security/security-claims",
    icon: "security",
    children: [],
    active: true,
    ext: false,
    sidebar: this.sidebar
  },
  {
    name: "Deployment Environments",
    route: "security/envs",
    icon: "security",
    children: [],
    active: true,
    ext: false,
    sidebar: this.sidebar
  }
];

  constructor() {
  }


}
