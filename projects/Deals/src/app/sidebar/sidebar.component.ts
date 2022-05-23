import { Component, OnInit } from "@angular/core";
import { MenuNode, FlatNode } from "src/app/core/ui/models/tree.model";
import { BasicTypes } from "../basic/services/basic-factory.service";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-sidebar",
  template: `
    <app-psw-sidebar [dataSource]="TREE_DATA" title="Deals"></app-psw-sidebar>
  `,
})
export class SidebarComponent {
  errorMessage;
  sidebar = "deals-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Dashboard",
      route: "deals/home",
      icon: "dashboard",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Bond",
      route: "deals/bonds",
      icon: "folder",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Equity",
      route: "deals/equity",
      icon: "folder_special",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Fx Spot",
      route: "deals/fxspots",
      icon: "attach_money",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Fx Forward",
      route: "deals/fxforwards",
      icon: "trending_up",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Swaps",
      route: "deals/swaps",
      icon: "repeat",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Repos",
      route: "deals/repos",
      icon: "request_quote",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Interbank",
      route: "deals/iams",
      icon: "apartment",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Common",
      route: "",
      icon: "menu_book",
      children: [
        {
          name: "Folders",
          route: "deals/basic/" + BasicTypes.Folder,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          children: [],
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Clearing Mode",
          route: "deals/basic/" + BasicTypes.ClearingMode,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "CounterParty",
          route: "deals/basic/" + BasicTypes.CounterParty,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Leg Types",
          route: "deals/basic/" + BasicTypes.LegType,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Floating Rates",
          route: "deals/basic/" + BasicTypes.FloatingRate,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Users",
          route: "deals/basic/" + BasicTypes.User,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          children: [],
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Currency",
          route: "deals/basic/" + BasicTypes.Currency,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          children: [],
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Seller",
          route: "deals/basic/" + BasicTypes.Seller,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          children: [],
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Puposes",
          route: "deals/basic/" + BasicTypes.Purpose,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          children: [],
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Correspondants",
          route: "deals/basic/" + BasicTypes.Correspondant,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          children: [],
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Deal Statuses",
          route: "deals/basic/" + BasicTypes.DealStatus,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          children: [],
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Deal Types",
          route: "deals/basic/" + BasicTypes.DealType,
          icon: "keyboard_arrow_right",
          active: true,
          children: [],
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Input Modes",
          route: "deals/basic/" + BasicTypes.InputMode,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          children: [],
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Brokers",
          route: "deals/basic/" + BasicTypes.Broker,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          children: [],
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: null,
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Administration",
      route: "",
      icon: "file_copy",
      children: [
        {
          name: "Mock Data",
          route: "deals/seed",
          icon: "file_copy",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: ["seed", "seedexport"],
        },
        {
          name: "Jobs Management",
          route: "deals/jobs",
          icon: "attach_money",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: ["config"],
        },
        /* {
          name: "Curve Configuration",
          route: "deals/curve-configuration",
          icon: "attach_money",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: ["config"],
        }, */
        {
          name: "Labels Configuration",
          route: "deals/label-config",
          icon: "attach_money",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.DEALS_PROJECT_NAME,
          areas: ["config"],
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: [],
    },

    {
      name: "FAQ",
      route: "deals/help",
      icon: "help",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.DEALS_PROJECT_NAME,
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
      if (menu.children.length > 0) {
        menu.children.map((x) => {
          x.active = this.claimVerifier.VerifiyWithArea(
            menu.project,
            x.areas,
            claims
          );
        });
      }
    });
  }
}
