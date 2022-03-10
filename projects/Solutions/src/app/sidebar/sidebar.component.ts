import { Component, OnInit } from "@angular/core";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { MenuNode } from "src/app/core/ui/models/tree.model";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-sidebar",
  template: `
    <app-psw-sidebar
      [dataSource]="TREE_DATA"
      title="Analytics"
    ></app-psw-sidebar>
  `,
})
export class SidebarComponent implements OnInit {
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
          ext: false,
          project: null,
          areas: null,
          children: [],
        },
        {
          name: "Portfolio simulation",
          route: "solutions/portfolio-simulation",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: null,
          areas: null,
          children: [],
        },
        {
          name: "Deal Checker",
          route: "solutions/deal-checker",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.DEALCHECKER_PROJECT_NAME,
          areas: null,
          children: [],
        },
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false,
      project: null,
      areas: null,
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
          ext: false,
          project: null,
          areas: null,
          children: [],
        },
        {
          name: "Simulator",
          route: "solutions/simulator",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: null,
          areas: null,
          children: [],
        },
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false,
      project: null,
      areas: null,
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
          ext: false,
          project: null,
          areas: null,
          children: [],
        },
        {
          name: "Balance",
          route: "solutions/balance",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: null,
          areas: null,
          children: [],
        },
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false,
      project: null,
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
