import { Component, OnInit } from "@angular/core";
import { ClaimService } from "projects/Security/src/app/claims/services/claim.service";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { MenuNode } from "src/app/core/ui/models/tree.model";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-sidebar",
  template: `
    <app-cmd-sidebar
      [dataSource]="TREE_DATA"
      title="Analytics"
    ></app-cmd-sidebar>
  `,
})
export class SidebarComponent implements OnInit {
  errorMessage;
  sidebar = "analytics-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Pricing",
      route: "",
      icon: "corporate_fare",
      children: [
        {
          name: "Bond Pricer",
          route: "analytics/pricers/bond",
          icon: "corporate_fare",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.QUANTHUB_PROJECT_NAME,
          areas: null,
        },

        {
          name: "Swap Pricer",
          // route: "analytics/pricers/swap",
          route: "",
          icon: "corporate_fare",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.QUANTHUB_PROJECT_NAME,
          areas: null,
        },

        {
          name: "CCS Pricer",
          // route: "analytics/pricers/ccs",
          route: "",
          icon: "corporate_fare",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.QUANTHUB_PROJECT_NAME,
          areas: null,
        },
        {
          name: "FxForward Pricer",
          // route: "analytics/pricers/fx-forward",
          route: "",
          icon: "corporate_fare",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.QUANTHUB_PROJECT_NAME,
          areas: null,
        },
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.QUANTHUB_PROJECT_NAME,
      areas: null,
    },
    {
      name: "PNL Analysis",
      route: "pnl-analysis",
      icon: "corporate_fare",
      children: [
        {
          name: "Bond Pnl analysis",
          route: "",
          // route: "analytics/pnl/bond",
          icon: "corporate_fare",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.QUANTHUB_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Swap Pnl analysis",
          // route: "analytics/pnl/swap",
          route: "",
          icon: "corporate_fare",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.QUANTHUB_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Equity Pnl analysis",
          // route: "analytics/pnl/equity",
          route: "",
          icon: "corporate_fare",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.QUANTHUB_PROJECT_NAME,
          areas: null,
        },
        {
          name: "FxForward Pnl analysis",
          // route: "analytics/pnl/fx-forward",
          route: "",
          icon: "corporate_fare",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.QUANTHUB_PROJECT_NAME,
          areas: null,
        },
        {
          name: "FxSpot Pnl analysis",
          // route: "analytics/pnl/fx-spot",
          route: "",
          icon: "corporate_fare",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.QUANTHUB_PROJECT_NAME,
          areas: null,
        },
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.QUANTHUB_PROJECT_NAME,
      areas: null,
    },
    {
      name: "PNL Simulation",
      route: "pnl-simulation",
      icon: "corporate_fare",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.QUANTHUB_PROJECT_NAME,
      areas: null,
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
      menu.active = this.claimVerifier.Verifiy([menu.project], claims);
    });
  }
}
