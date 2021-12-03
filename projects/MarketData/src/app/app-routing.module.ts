import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { ConfigurationComponent } from "./configuration/configuration.component";
import { RatesComponent } from "./rates/rates.component";
import { EquityComponent } from "./equity/equity.component";
import { ForexComponent } from "./forex/forex.component";
import { BondComponent } from "./bond/bond.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { JobsComponent } from "./jobs/jobs.component";
import { FieldMappingService } from "./field-mapping/services/field-mapping.service";
import { FieldMappingComponent } from "./field-mapping/field-mapping.component";
import { TransactionCurveSourceApiComponent } from "./transaction-curve-source-api/transaction-curve-source-api.component";
import { HelpComponent } from "./help/help.component";
import { BasicComponent } from "./basic/basic.component";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { BondConfigRicComponent } from "./configuration-rics/bond-config-ric/bond-config-ric.component";
import { CurveConfigRicComponent } from "./configuration-rics/curve-config-ric/curve-config-ric.component";
import { FixingConfigRicComponent } from "./configuration-rics/fixing-config-ric/fixing-config-ric.component";
import { ForexConfigRicComponent } from "./configuration-rics/forex-config-ric/forex-config-ric.component";
import { EquityConfigRicComponent } from "./configuration-rics/equity-config-ric/equity-config-ric.component";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { environment } from "src/environments/environment";
import { LabelResolverService } from "src/app/core/resolvers/label-resolver.service";
import { AuditLabelsResolver } from "src/app/core/resolvers/audit-resolver.resolver";
import { CONSTS } from "src/environments/environment.consts";
import { ImportCurveComponent } from "./import-curve/import-curve.component";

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
    resolve: {
      labels: LabelResolverService,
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
    resolve: {
      labels: LabelResolverService,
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
    resolve: {
      labels: LabelResolverService,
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
    resolve: {
      labels: LabelResolverService,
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
    resolve: {
      auditLabels: AuditLabelsResolver,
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
    resolve: {
      auditLabels: AuditLabelsResolver,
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
    resolve: {
      auditLabels: AuditLabelsResolver,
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
      entity: "CurveAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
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
      entity: "FixingAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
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
      entity: "ForexAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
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
      entity: "EquityAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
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
export class AppRoutingModule {}
