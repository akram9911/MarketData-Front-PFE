import { Component, OnInit } from "@angular/core";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { MenuNode } from "src/app/core/ui/models/tree.model";
import { CONSTS } from "src/environments/environment.consts";
import { BasicTypes } from "../../basic/services/basic-factory.service";
import {
  InternalCurveType,
  InternalEquityType,
  InternalForexType,
} from "../../common/enums.enum";

@Component({
  selector: "app-market-sidebar",
  template: `
    <app-psw-sidebar
      [dataSource]="TREE_DATA"
      title="Market Data"
    ></app-psw-sidebar>
  `,
})
export class SidebarComponent implements OnInit {
  errorMessage: string;
  private readonly sidebar = "market-data-sidebar";

  TREE_DATA: MenuNode[] = [
    {
      name: "Dashboard",
      route: "market-data/home",
      icon: "space_dashboard",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: null,
    },
    {
      name: "AI Analysis",
      route: "market-data/ai-analysis",
      icon: "auto_awesome",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["config"],
    },
    {
      name: "Rates",
      route: "",
      icon: "show_chart",
      children: [
        {
          name: "Bond curves",
          route: "market-data/rates/" + InternalCurveType.BondCurve,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Swap curves",
          route: "market-data/rates/" + InternalCurveType.SwapCurve,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Currency basis curves",
          route: "market-data/rates/" + InternalCurveType.CurrencyBasisCurve,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Moroccan curve",
          route: "market-data/rates/" + InternalCurveType.MoroccanBondCurve,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Fixings",
          route: "market-data/rates/" + InternalCurveType.Fixing,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Senegal Yield Curves",
          route: "market-data/senegal-yield-curves",
          icon: "trending_up",
          children: [],
          active: false,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: ["config"],
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Equities",
      route: "",
      icon: "candlestick_chart",
      children: [
        {
          name: "Stocks",
          route: "market-data/equities/" + InternalEquityType.Stock,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Indexes",
          route: "market-data/equities/" + InternalEquityType.Index,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
          children: [],
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: null,
    },
    {
      name: "VL OPCVM",
      route: "market-data/opcvm",
      icon: "visibility",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: null,
      tag: "new",
      tagLevel: "success",
    },
    {
      name: "Forex",
      route: "",
      icon: "currency_exchange",
      children: [
        {
          name: "Spots",
          route: "market-data/forex/" + InternalForexType.Spot,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "BAM MAD Fixings",
          route: "market-data/forex/" + InternalForexType.BAMFixing,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Forwards",
          route: "market-data/forex/" + InternalForexType.Forward,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
          children: [],
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Bonds",
      route: "market-data/bond",
      icon: "account_balance_wallet",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Configuration",
      route: "",
      icon: "settings",
      children: [
        {
          name: "Jobs management",
          route: "market-data/jobs",
          icon: "schedule",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: ["config"],
        },
        {
          name: "Field mapping",
          route: "market-data/dss-fields",
          icon: "list_alt",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: ["config"],
        },
        {
          name: "Transaction curve source",
          route: "market-data/transaction-curve-source-api",
          icon: "cloud_download",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: ["config"],
        },
        {
          name: "Label configuration",
          route: "market-data/label-config",
          icon: "label",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: ["config"],
        },
        {
          name: "Import curves",
          route: "market-data/import-curve",
          icon: "upload_file",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: ["config"],
        },
        {
          name: "Import data",
          route: "market-data/import-data",
          icon: "drive_folder_upload",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: ["config"],
        },
        {
          name: "Pricing History",
          route: "market-data/configuration/pricing-history",
          icon: "history",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: ["config"],
        },
        {
          name: "Configuration Heure",
          route: "market-data/configuration-heure",
          icon: "access_time",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: ["config"],
        },
        {
          name: "RIC Configuration",
          route: "",
          icon: "tune",
          children: [
            {
              name: "Bonds",
              route: "market-data/config-ric/bonds",
              icon: "keyboard_arrow_right",
              children: [],
              active: true,
              sidebar: this.sidebar,
              ext: false,
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
            },
            {
              name: "Curves",
              route: "market-data/config-ric/curves",
              icon: "keyboard_arrow_right",
              children: [],
              active: true,
              sidebar: this.sidebar,
              ext: false,
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
            },
            {
              name: "Fixings",
              route: "market-data/config-ric/fixings",
              icon: "keyboard_arrow_right",
              children: [],
              active: true,
              sidebar: this.sidebar,
              ext: false,
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
            },
            {
              name: "Forexes",
              route: "market-data/config-ric/forexes",
              icon: "keyboard_arrow_right",
              children: [],
              active: true,
              sidebar: this.sidebar,
              ext: false,
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
            },
            {
              name: "Equities",
              route: "market-data/config-ric/equities",
              icon: "keyboard_arrow_right",
              children: [],
              active: true,
              sidebar: this.sidebar,
              ext: false,
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
            },
          ],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: ["config"],
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["config"],
    },
    {
      name: "Reference Data",
      route: "",
      icon: "dataset",
      children: [
        {
          name: "Issuers",
          route: "market-data/basic/" + BasicTypes.Issuer,
          icon: "keyboard_arrow_right",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Countries",
          route: "market-data/basic/" + BasicTypes.Country,
          icon: "keyboard_arrow_right",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Currencies",
          route: "market-data/basic/" + BasicTypes.Currency,
          icon: "keyboard_arrow_right",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Index Descriptions",
          route: "market-data/basic/" + BasicTypes.IndexDescription,
          icon: "keyboard_arrow_right",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Tenor Descriptions",
          route: "market-data/basic/" + BasicTypes.TenorDescription,
          icon: "keyboard_arrow_right",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false,
          project: CONSTS.MARKET_PROJECT_NAME,
          areas: null,
        },
      ],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: null,
    },
    {
      name: "FAQ",
      route: "market-data/help",
      icon: "help_outline",
      children: [],
      active: false,
      sidebar: this.sidebar,
      ext: false,
      project: CONSTS.MARKET_PROJECT_NAME,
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
      () => {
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

      if (menu.children && menu.children.length > 0) {
        menu.children.forEach((child) => {
          child.active = this.claimVerifier.VerifiyWithArea(
            child.project,
            child.areas,
            claims
          );

          if (child.children && child.children.length > 0) {
            child.children.forEach((subChild) => {
              subChild.active = this.claimVerifier.VerifiyWithArea(
                subChild.project,
                subChild.areas,
                claims
              );
            });
          }
        });
      }
    });
  }
}