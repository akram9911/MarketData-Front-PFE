import { Component, OnInit } from "@angular/core";
import { MatTreeFlatDataSource, MatTreeFlattener } from "@angular/material";
import { FlatTreeControl } from "@angular/cdk/tree";
import { MenuNode, FlatNode } from "src/app/core/ui/models/tree.model";
import { Router } from "@angular/router";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { CONSTS } from "src/environments/environment.consts";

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
  errorMessage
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
      project : null,
      areas : null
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
          project : CONSTS.PLATFORMDOCS_PROJECT_NAME,
      areas : null
        },
        {
          name: "Categories",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          icon: "add",
          route: "documentation/categories",
          children: [],
          project : CONSTS.PLATFORMDOCS_PROJECT_NAME,
      areas : null
        },
        {
          name: "Tags",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          icon: "add",
          route: "documentation/tags",
          children: [],
          project : CONSTS.PLATFORMDOCS_PROJECT_NAME,
      areas : null
        },
        {
          name: "Versions",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          icon: "add",
          route: "documentation/version",
          children: [],
          project : CONSTS.PLATFORMDOCS_PROJECT_NAME,
      areas : null
        },
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false,
      project : CONSTS.PLATFORMDOCS_PROJECT_NAME,
      areas : null
    },
  ];
  constructor(
    private claimVerifier: ClaimVerifier,
    private authService: AuthenticationService
  ) {}
  ngOnInit(): void {
    this.authService.currentUser.subscribe(
      (user) => {
        if (user != null) {
          this.verifyMenus(user.claims);
        }
      },
      (err) => {
        this.errorMessage = "Error Loading Claims !";
      }
    );
  }
  verifyMenus(claims): void {
    this.TREE_DATA.forEach((menu) => {
      menu.active = this.claimVerifier.Verifiy(menu.project != null ? [menu.project] : [], claims);
    });
  }
}
