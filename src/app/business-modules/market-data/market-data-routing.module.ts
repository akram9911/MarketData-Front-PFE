import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./components/home/home.component";
import { SidebarComponent } from "./components/sidebar/sidebar.component";
import { ConfigurationComponent } from "./components/configuration/configuration.component";
import { RatesComponent } from "./components/rates/rates.component";
import { EquityComponent } from "./components/equity/equity.component";
import { ForexComponent } from "./components/forex/forex.component";
import { BondComponent } from "./components/bond/bond.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { JobsComponent } from "./components/jobs/jobs.component";
import { FieldMappingComponent } from "./components/field-mapping/field-mapping.component";
import { TransactionCurveSourceApiComponent } from "./components/transaction-curve-source-api/transaction-curve-source-api.component";
import { HelpComponent } from "./components/help/help.component";
import { BasicComponent } from "./components/basic/basic.component";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { BondConfigRicComponent } from "./components/configuration-rics/bond-config-ric/bond-config-ric.component";
import { CurveConfigRicComponent } from "./components/configuration-rics/curve-config-ric/curve-config-ric.component";
import { FixingConfigRicComponent } from "./components/configuration-rics/fixing-config-ric/fixing-config-ric.component";
import { ForexConfigRicComponent } from "./components/configuration-rics/forex-config-ric/forex-config-ric.component";
import { EquityConfigRicComponent } from "./components/configuration-rics/equity-config-ric/equity-config-ric.component";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { environment } from "src/environments/environment";
import { CONSTS } from "src/environments/environment.consts";
import { ImportCurveComponent } from "./components/import-curve/import-curve.component";

const routes: Routes = [
  {
    path: "market-data/home",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.MARKET_PROJECT_NAME, areas: [] },
    children: [
      {
        path: "",
        component: HomeComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data-sidebar",
    component: SidebarComponent,
  },
  {
    path: "market-data/configuration",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.MARKET_PROJECT_NAME, areas: ["config"] },
    children: [
      {
        path: "",
        component: ConfigurationComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/rates/:curveType",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: [],
      envurl: environment.MARKET_API_URL,
    },
    children: [
      {
        path: "",
        component: RatesComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/equities/:type",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: [],
      envurl: environment.MARKET_API_URL,
    },
    children: [
      {
        path: "",
        component: EquityComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/forex/:type",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: [],
      envurl: environment.MARKET_API_URL,
    },
    children: [
      {
        path: "",
        component: ForexComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/bond",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: [],
      envurl: environment.MARKET_API_URL,
    },
    children: [
      {
        path: "",
        component: BondComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/jobs",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.MARKET_PROJECT_NAME, areas: ["config"] },
    children: [
      {
        path: "",
        component: JobsComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/dss-fields",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["config"],
      envurl: environment.MARKET_API_URL,
      entity: "DssFieldAudit",
    },
    children: [
      {
        path: "",
        component: FieldMappingComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/transaction-curve-source-api",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["config"],
      envurl: environment.MARKET_API_URL,
      entity: "TransactionCurveAudit",
    },
    children: [
      {
        path: "",
        component: TransactionCurveSourceApiComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/basic/:type",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.MARKET_PROJECT_NAME, areas: [] },
    children: [
      {
        path: "",
        component: BasicComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/config-ric/bonds",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["config"],
      envurl: environment.MARKET_API_URL,
      entity: "BondAudit",
    },
    children: [
      {
        path: "",
        component: BondConfigRicComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/config-ric/curves",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["config"],
      envurl: environment.MARKET_API_URL,
    },
    children: [
      {
        path: "",
        component: CurveConfigRicComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/config-ric/fixings",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["config"],
      envurl: environment.MARKET_API_URL,
    },
    children: [
      {
        path: "",
        component: FixingConfigRicComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/config-ric/forexes",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["config"],
      envurl: environment.MARKET_API_URL,
    },

    children: [
      {
        path: "",
        component: ForexConfigRicComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/config-ric/equities",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["config"],
      envurl: environment.MARKET_API_URL,
    },

    children: [
      {
        path: "",
        component: EquityConfigRicComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/label-config",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      path: environment.MARKET_API_URL + "/Configs",
      modelPath: environment.MARKET_API_URL + "/BaseModels",
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["config"],
    },
    children: [
      {
        path: "",
        component: LabelConfigComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/import-curve",
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ["config"],
    },
    children: [
      {
        path: "",
        component: ImportCurveComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "market-data/help",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.MARKET_PROJECT_NAME, areas: [] },
    children: [
      {
        path: "",
        component: HelpComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
  exports: [RouterModule],
})
export class MarketDataRoutingModule {}
