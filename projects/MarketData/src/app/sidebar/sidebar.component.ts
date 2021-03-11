import { Component } from "@angular/core";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { MenuNode } from "src/app/core/ui/models/tree.model";
import { CONSTS } from "src/environments/environment.consts";
import { BasicTypes } from "../basic/services/basic-factory.service";
import {
  InternalCurveType,
  InternalEquityType,
  InternalForexType
} from "../common/enums.enum";

@Component({
  selector: "app-market-sidebar",
  template: `
    <app-cmd-sidebar
      [dataSource]="TREE_DATA"
      title="Market Data"
    ></app-cmd-sidebar>
  `
})
export class SidebarComponent {
  constructor(private claimVerifier : ClaimVerifier) {}
  TREE_DATA: MenuNode[] = [
    {
      name: "Dashboard",
      route: "market-data/home",
      icon: "dashboard",
      children: [],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.MARKET_PROJECT_NAME, null),
      sidebar : "market-data-sidebar",
      ext : false
    },
    {
      name: "Rates",
      route: "",
      icon: "account_balance",
      children: [
        {
          name: "Bond Curves",
          route: "market-data/rates/" + InternalCurveType.BondCurve,
          icon: "",
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Swap Curves",
          route: "market-data/rates/" + InternalCurveType.SwapCurve,
          icon: "",
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Currency Basis Curves",
          route: "market-data/rates/" + InternalCurveType.CurrencyBasisCurve,
          icon: "",
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Moroccan Curve",
          route: "market-data/rates/" + InternalCurveType.MoroccanBondCurve,
          icon: "",
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Fixings",
          route: "market-data/rates/" + InternalCurveType.Fixing,
          icon: "",
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        }
      ],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.MARKET_PROJECT_NAME, null),
      sidebar : "market-data-sidebar",
      ext : false
    },
    {
      name: "Equities",
      route: "",
      icon: "attach_money",
      children: [
        {
          name: "Stocks",
          route: "market-data/equities/" + InternalEquityType.Stock,
          icon: "",
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Indices",
          route: "market-data/equities/" + InternalEquityType.Index,
          icon: "",
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        }
      ],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.MARKET_PROJECT_NAME, null),
      sidebar : "market-data-sidebar",
      ext : false
    },
    {
      name: "Forex",
      route: "",
      icon: "attach_money",
      children: [
        {
          name: "Spots",
          route: "market-data/forex/" + InternalForexType.Spot,
          icon: "",
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "BAM MAD Fixings",
          route: "market-data/forex/" + InternalForexType.BAMFixing,
          icon: "",
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Forwards",
          route: "market-data/forex/" + InternalForexType.Forward,
          icon: "",
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        }
      ],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.MARKET_PROJECT_NAME, null),
      sidebar : "market-data-sidebar",
      ext : false
    },
    {
      name: "Bonds",
      route: "market-data/bond",
      icon: "attach_money",
      children: [],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.MARKET_PROJECT_NAME, null),
      sidebar : "market-data-sidebar",
      ext : false
    },
    {
      name: "Configuration",
      route: "market-data",
      icon: "build",
      children: [
        {
          name: "Jobs Management",
          route: "market-data/jobs",
          icon: "schedule",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        }, {
          name: "Field Mapping",
          route: "market-data/dss-fields",
          icon: "list",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        }, {
          name: "Transaction Curve Source",
          route: "market-data/transaction-curve-source-api",
          icon: "cloud_download",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Label Configuration",
          route: "market-data/label-config",
          icon: "cloud_download",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        }
      ],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.MARKET_PROJECT_NAME, ['config']),
      sidebar : "market-data-sidebar",
      ext : false
    },
    {
      name: "Configuration Rics",
      route: "",
      icon: "build",
      children: [
        {
          name: "Bonds",
          route: "market-data/config-ric/bonds",
          icon: "",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Curves",
          route: "market-data/config-ric/curves",
          icon: "",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Fixings",
          route: "market-data/config-ric/fixings",
          icon: "",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Forexes",
          route: "market-data/config-ric/forexes",
          icon: "",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Equities",
          route: "market-data/config-ric/equities",
          icon: "",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
      ],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.MARKET_PROJECT_NAME, ['config']),
      sidebar : "market-data-sidebar",
      ext : false
    },
    {
      name: "Common",
      route: "",
      icon: "build",
      children: [
        {
          name: "Issuers",
          route: "market-data/basic/" + BasicTypes.Issuer,
          icon: "",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Countries",
          route: "market-data/basic/" + BasicTypes.Country,
          icon: "",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Currencies",
          route: "market-data/basic/" + BasicTypes.Currency,
          icon: "",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Index Descriptions",
          route: "market-data/basic/" + BasicTypes.IndexDescription,
          icon: "",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
        {
          name: "Tenor Descriptions",
          route: "market-data/basic/" + BasicTypes.TenorDescription,
          icon: "",
          children: [],
          active: true,
          sidebar : "market-data-sidebar",
          ext : false
        },
      ],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.MARKET_PROJECT_NAME, null),
      sidebar : "market-data-sidebar",
      ext : false
    },
    {
      name: "FAQ",
      route: "market-data/help",
      icon: "help",
      children: [],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.MARKET_PROJECT_NAME, null),
      sidebar : "market-data-sidebar",
      ext : false
    }
  ];

}
