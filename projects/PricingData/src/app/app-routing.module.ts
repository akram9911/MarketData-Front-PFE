import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { FundingCurveComponent } from "./funding-curve/funding-curve.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { HomeComponent } from "./home/home.component";
import { FxForwardComponent } from "./fx-forward/fx-forward.component";
import { BamCurveComponent } from "./bam-curve/bam-curve.component";
import { TenorComponent } from "./tenor/tenor.component";
import { TenorConfigComponent } from "./tenor-config/tenor-config.component";
import { HelpComponent } from "./help/help.component";
import { JobMonitorComponent } from "./job-monitor/job-monitor.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { environment } from "src/environments/environment";
import { LabelResolverService } from "src/app/core/resolvers/label-resolver.service";
import { AuditLabelsResolver } from "src/app/core/resolvers/audit-resolver.resolver";
import { CONSTS } from "src/environments/environment.consts";

const routes: Routes = [
  {
    path: "pricing-data/funding-curve",
    component: FundingCurveComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: [],
      envurl: environment.PRICING_URL,
    },
    resolve: {
      labels: LabelResolverService,
    },
  },
  {
    path: "pricing-data/home",
    component: HomeComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PRICING_PROJECT_NAME, areas: [] },
  },
  {
    path: "pricing-data/fx-forward",
    component: FxForwardComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: [],
      envurl: environment.PRICING_URL,
      entity: "FXForwardAudit",
    },
    resolve: {
      labels: LabelResolverService,
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "pricing-data/bam-curve",
    component: BamCurveComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: [],
      envurl: environment.PRICING_URL,
      entity: "BamCurveAudit",
    },
    resolve: {
      labels: LabelResolverService,
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "pricing-data/tenor",
    component: TenorComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: ['config'],
      entity: "TenorAudit",
      envurl: environment.PRICING_URL,
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "pricing-data/tenor/config",
    component: TenorConfigComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: ["config"],
      entity: "TenorConfigAudit",
      envurl: environment.PRICING_URL,
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "pricing-data/jobs",
    component: JobMonitorComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PRICING_PROJECT_NAME, areas: ["config"] },
  },
  {
    path: "pricing-data/help",
    component: HelpComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PRICING_PROJECT_NAME, areas: [] },
  },
  {
    path: "pricing-data/label-config",
    component: LabelConfigComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      path: environment.PRICING_URL + "/Configs",
      modelPath: environment.PRICING_URL + "/BaseModels",
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: ['config'],
    },
  },
  {
    path: "pricing-data-sidebar",
    component: SidebarComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
