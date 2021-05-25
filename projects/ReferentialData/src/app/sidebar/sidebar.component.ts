import { Component, OnInit } from "@angular/core";
import { BasicTypes } from "../basic/services/basic-factory";
import { MenuNode } from "src/app/core/ui/models/tree.model";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { CONSTS } from "src/environments/environment.consts";
import { AuthenticationService } from "src/app/auth/services/authentication.service";

@Component({
  selector: "app-sidebar",
  template: `
    <app-cmd-sidebar
      [dataSource]="TREE_DATA"
      title="Referential Data"
    ></app-cmd-sidebar>
  `,
})
export class SidebarComponent implements OnInit {
  errorMessage;
  constructor(private claimVerifier: ClaimVerifier, private authService : AuthenticationService) {}
  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => {
      if(user != null){
        this.verifyMenus(user.claims);
      }
    }, err => {
      this.errorMessage = 'Error Loading Claims !';
    })
  }
  verifyMenus(claims): void {
    this.TREE_DATA.forEach((menu) => {
      menu.active = this.claimVerifier.VerifiyWithArea(menu.project, menu.areas , claims);
    });
  }
  sidebar = "ref-data-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Overview",
      route: "ref-data/home",
      icon: "dashboard",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
    },
    {
      name: "Bonds",
      route: "ref-data/bonds",
      icon: "folder",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
    },
    {
      name: "Equities",
      route: "ref-data/actions",
      icon: "attach_money",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
    },
    {
      name: "Corporate Actions",
      route: "ref-data/ost",
      icon: "visibility",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
    },
    {
      name: "Entities",
      route: "ref-data/tiers",
      icon: "people",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
    },
    {
      name: "Conventions",
      route: "",
      icon: "menu_book",
      children: [
        {
          name: "Calendars",
          route: "ref-data/basic/" + BasicTypes.Calendar,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Frequencies",
          route: "ref-data/basic/" + BasicTypes.Frequency,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Date Rollings",
          route: "ref-data/basic/" + BasicTypes.DateRolling,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Day Counts",
          route: "ref-data/basic/" + BasicTypes.DayCount,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Day Types",
          route: "ref-data/basic/" + BasicTypes.DayType,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
    },
    {
      name: "Common",
      route: "",
      icon: "view_module",
      children: [
        {
          name: "Asset Classes",
          route: "ref-data/basic/" + BasicTypes.AssetClasses,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Bond Sub Classes",
          route: "ref-data/basic/" + BasicTypes.BondSubClass,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Forms",
          route: "ref-data/basic/" + BasicTypes.Forms,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Equity Classes",
          route: "ref-data/basic/" + BasicTypes.EquityClasses,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Equity Types",
          route: "ref-data/basic/" + BasicTypes.EquityTypes,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Countries",
          route: "ref-data/basic/" + BasicTypes.Countries,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Currencies",
          route: "ref-data/basic/" + BasicTypes.Currencies,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Sectors",
          route: "ref-data/basic/" + BasicTypes.Sectors,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Seniorities",
          route: "ref-data/basic/" + BasicTypes.Seniorities,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Indexations",
          route: "ref-data/basic/" + BasicTypes.Indexations,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Modes",
          route: "ref-data/basic/" + BasicTypes.Modes,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Amortization Modes",
          route: "ref-data/basic/" + BasicTypes.AmortizationModes,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "CorpAction Types",
          route: "ref-data/basic/" + BasicTypes.CorpActionTypes,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Swift Codes",
          route: "ref-data/basic/" + BasicTypes.SwiftCodes,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Option Styles",
          route: "ref-data/basic/" + BasicTypes.OptionStyles,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Settlements",
          route: "ref-data/basic/" + BasicTypes.Settlements,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Quotation Modes",
          route: "ref-data/basic/" + BasicTypes.QuotationModes,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
        {
          name: "Stock Exchanges",
          route: "ref-data/basic/" + BasicTypes.StockExchange,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
    },
    {
      name: "Configuration",
      route: "ref-data",
      icon: "build",
      children: [
        {
          name: "Holiday Rules",
          route: "ref-data/configuration/holidays-rule",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : ["config"]
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : ["config"]
    },

    {
      name: "Administration",
      route: "ref-data/import",
      icon: "cloud_upload",
      children: [
        {
          name: "Default Values",
          route: "ref-data/configuration/default-values",
          icon: "keyboard_arrow_right",
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : ["administration"]

        },
        {
          name: "Required Fields (CorpActions)",
          route: "ref-data/configuration/required-fields",
          icon: "keyboard_arrow_right",
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : ["administration"]
        },
        {
          name: "Mock Data",
          route: "ref-data/seed",
          icon: "cloud_download",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : ["seed"]
        },
        {
          name: "Label Configuration",
          route: "ref-data/label-config",
          icon: "cloud_download",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : ["administration"]
        },
        {
          name: "Import Data",
          route: "ref-data/import",
          icon: "cloud_upload",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : ["administration"]
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : ["administration"]
    },
    {
      name: "System Dashboard",
      route: "ref-data/tech-dashboard",
      icon: "dns",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : ["administration"]
    },
    {
      name: "FAQ",
      route: "ref-data/help",
      icon: "help",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false,
      project : CONSTS.REFERENTIAL_PROJECT_NAME,
      areas : null
    },
  ];


}
