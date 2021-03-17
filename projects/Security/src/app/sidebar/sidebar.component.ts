import { Component, OnInit } from "@angular/core";
import { MatTreeFlatDataSource, MatTreeFlattener } from "@angular/material";
import { FlatTreeControl } from "@angular/cdk/tree";
import { MenuNode, FlatNode } from "src/app/core/ui/models/tree.model";
import { Router } from "@angular/router";
import { ClaimCategory } from "../claims/models/claim-category.enum";
import { CONSTS } from "src/environments/environment.consts";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { AuthenticationService } from "src/app/auth/services/authentication.service";

@Component({
  selector: "app-sidebar",
  template: ` <app-cmd-sidebar
    [dataSource]="TREE_DATA"
    title="Security"
    [backButton]="false"
  ></app-cmd-sidebar>`,
})
export class SidebarComponent implements OnInit {
  sidebar = "security-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Users",
      route: "security/users",
      icon: "person",
      children: [],
      active: true,
      ext: false,
      sidebar: this.sidebar,
      project: CONSTS.SECURITY_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Roles",
      route: "security/roles",
      icon: "perm_contact_calendar",
      children: [],
      active: true,
      ext: false,
      sidebar: this.sidebar,
      project: CONSTS.SECURITY_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Addins",
      route: "security/addins",
      icon: "extension",
      children: [],
      active: true,
      ext: false,
      sidebar: this.sidebar,
      project: CONSTS.SECURITY_PROJECT_NAME,
      areas: null,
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
          sidebar: this.sidebar,
          project: CONSTS.SECURITY_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Areas",
          route: "security/claims/" + ClaimCategory.Area,
          icon: "keyboard_arrow_right",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          project: CONSTS.SECURITY_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Operations",
          route: "security/claims/" + ClaimCategory.Operation,
          icon: "keyboard_arrow_right",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          project: CONSTS.SECURITY_PROJECT_NAME,
          areas: null,
        },
      ],
      active: true,
      ext: false,
      sidebar: this.sidebar,
      project: CONSTS.SECURITY_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Security Claims",
      route: "security/security-claims",
      icon: "security",
      children: [],
      active: true,
      ext: false,
      sidebar: this.sidebar,
      project: CONSTS.SECURITY_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Deployment Environments",
      route: "security/envs",
      icon: "security",
      children: [],
      active: true,
      ext: false,
      sidebar: this.sidebar,
      project: CONSTS.SECURITY_PROJECT_NAME,
      areas: null,
    },
  ];

  errorMessage;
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
      menu.active = this.claimVerifier.VerifiyWithArea(
        menu.project,
        menu.areas,
        claims
      );
    });
  }
}
