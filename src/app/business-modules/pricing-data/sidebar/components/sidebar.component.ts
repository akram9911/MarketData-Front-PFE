import { Component, OnInit } from "@angular/core";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { MenuNode, FlatNode } from "src/app/core/ui/models/tree.model";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-sidebar",
  template: `
    <app-psw-sidebar
      [dataSource]="TREE_DATA"
      title="Pricing Data"
    ></app-psw-sidebar>
  `,
})
export class SidebarComponent implements OnInit {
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
  sidebar = "pricing-data-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Funding Curve",
      route: "",
      icon: "account_balance",
      children: [
        {
          name: "Dashboard",
          route: "pricing-data/home",
          icon: "dashboard",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Funding pricing curve",
          route: "pricing-data/funding-curve",
          icon: "account_balance",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Funding swap curve",
          route: "pricing-data/swap-curve",
          icon: "account_balance",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: null,
        },
        /* {
          name: "FX forward",
          route: "pricing-data/fx-forward",
          icon: "attach_money",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: null,
        }, */
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Moroccan treasury Curves",
      route: "",
      icon: "attach_money",
      children: [
        {
          name: "Market curve",
          route: "pricing-data/bam-curve",
          icon: "attach_money",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Extended curve",
          route: "pricing-data/bam-curve-extended",
          icon: "attach_money",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Zero coupon curve",
          route: "pricing-data/zero-coupon",
          icon: "attach_money",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: null,
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Discounted exchange rates",
      route: "pricing-data/discounted-exchange-rates",
      icon: "dashboard",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Configuration",
      route: "",
      icon: "content_paste",
      children: [
        {
          name: "Tenor listing",
          route: "pricing-data/tenor",
          icon: "content_paste",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: ["config"],
          children: [],
        },
        {
          name: "Tenor configuration",
          route: "pricing-data/tenor/config",
          icon: "build",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: ["config"],
          children: [],
        },
        {
          name: "Euro bonds configuration",
          route: "pricing-data/euro-bond-zc/config",
          icon: "build",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: ["config"],
          children: [],
        }
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: ["config"],
    },
    {
      name: "Administration",
      route: "",
      icon: "schedule",
      children: [
        {
          name: "Jobs management",
          route: "pricing-data/jobs",
          icon: "schedule",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: ["config"],
        },
        {
          name: "Labels configuration",
          route: "pricing-data/label-config",
          icon: "schedule",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: ["config"],
        },
        {
          name: "History generation",
          route: "pricing-data/history-generation",
          icon: "schedule",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.PRICING_PROJECT_NAME,
          areas: ["config"],
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: ["config"],
    },

    {
      name: "FAQ",
      route: "pricing-data/help",
      icon: "help",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: null,
    },
  ];
}
