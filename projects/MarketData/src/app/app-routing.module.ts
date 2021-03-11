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

const routes: Routes = [
  {
    path: "market-data/home",
    component: HomeComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.MARKET_PROJECT_NAME, areas: [] },
  },
  {
    path: "market-data-sidebar",
    component: SidebarComponent,
  },
  {
    path: "market-data/configuration",
    component: ConfigurationComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.MARKET_PROJECT_NAME, areas: ['config'] },
  },
  {
    path: "market-data/rates/:curveType",
    component: RatesComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: [],
      envurl: environment.MARKET_API_URL,
    },
    resolve: {
      labels: LabelResolverService,
    },
  },
  {
    path: "market-data/equities/:type",
    component: EquityComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: [],
      envurl: environment.MARKET_API_URL,
    },
    resolve: {
      labels: LabelResolverService,
    },
  },
  {
    path: "market-data/forex/:type",
    component: ForexComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: [],
      envurl: environment.MARKET_API_URL,
    },
    resolve: {
      labels: LabelResolverService,
    },
  },
  {
    path: "market-data/bond",
    component: BondComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: [],
      envurl: environment.MARKET_API_URL,
    },
    resolve: {
      labels: LabelResolverService,
    },
  },
  {
    path: "market-data/jobs",
    component: JobsComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.MARKET_PROJECT_NAME, areas: ['config'] },
  },
  {
    path: "market-data/dss-fields",
    component: FieldMappingComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ['config'],
      envurl: environment.MARKET_API_URL,
      entity: "DssFieldAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "market-data/transaction-curve-source-api",
    component: TransactionCurveSourceApiComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ['config'],
      envurl: environment.MARKET_API_URL,
      entity: "TransactionCurveAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "market-data/basic/:type",
    component: BasicComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.MARKET_PROJECT_NAME, areas: [] },
  },
  {
    path: "market-data/config-ric/bonds",
    component: BondConfigRicComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ['config'],
      envurl: environment.MARKET_API_URL,
      entity: "BondAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "market-data/config-ric/curves",
    component: CurveConfigRicComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ['config'],
      envurl: environment.MARKET_API_URL,
      entity: "CurveAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "market-data/config-ric/fixings",
    component: FixingConfigRicComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ['config'],
      envurl: environment.MARKET_API_URL,
      entity: "FixingAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "market-data/config-ric/forexes",
    component: ForexConfigRicComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ['config'],
      envurl: environment.MARKET_API_URL,
      entity: "ForexAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "market-data/config-ric/equities",
    component: EquityConfigRicComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ['config'],
      envurl: environment.MARKET_API_URL,
      entity: "EquityAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "market-data/label-config",
    component: LabelConfigComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      path: environment.MARKET_API_URL + "/Configs",
      modelPath: environment.MARKET_API_URL + "/BaseModels",
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: ['config'],
    },
  },
  {
    path: "market-data/help",
    component: HelpComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.MARKET_PROJECT_NAME, areas: [] },
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
