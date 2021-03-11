import { SeedBondsComponent } from "./seed/dialogs/seed-bonds/seed-bonds.component";
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { HomeComponent } from "./home/home.component";
import { BondsComponent } from "./bonds/bonds.component";
import { EntitiesComponent } from "./entities/entities.component";
import { BasicComponent } from "./basic/basic.component";
import { ActionsComponent } from "./actions/actions.component";
import { CorporateActionComponent } from "./corporate-action/corporate-action.component";
import { DefaultValuesComponent } from "./configuration/default-values/default-values.component";
import { HolidaysRuleComponent } from "./configuration/holidays-rule/holidays-rule.component";
import { RequiredFieldsComponent } from "./configuration/required-fields/required-fields.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { HelpComponent } from "./help/help.component";
import { ImportComponent } from "./import/import.component";
import { SeedComponent } from "./seed/seed.component";
import { TechnicalDashboardComponent } from "./technical-dashboard/technical-dashboard.component";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { environment } from "src/environments/environment";
import { LabelResolverService } from "src/app/core/resolvers/label-resolver.service";
import { AuditLabelsResolver } from "src/app/core/resolvers/audit-resolver.resolver";
import { CONSTS } from "src/environments/environment.consts";

const routes: Routes = [
  {
    path: "ref-data-sidebar",
    component: SidebarComponent,
  },
  {
    path: "ref-data/home",
    component: HomeComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.REFERENTIAL_PROJECT_NAME, areas: [] },
  },
  {
    path: "ref-data/bonds",
    component: BondsComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: [],
      envurl: environment.REFERENTIAL_API_URL,
      entity: "BondAudit",
    },
    resolve: {
      labels: LabelResolverService,
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "ref-data/actions",
    component: ActionsComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: [],
      envurl: environment.REFERENTIAL_API_URL,
      entity: "EquityAudit",
    },
    resolve: {
      labels: LabelResolverService,
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "ref-data/ost",
    component: CorporateActionComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: [],
      envurl: environment.REFERENTIAL_API_URL,
      entity: "CorporateActionAudit",
    },
    resolve: {
      labels: LabelResolverService,
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "ref-data/tiers",
    component: EntitiesComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.REFERENTIAL_PROJECT_NAME, areas: [] },
  },
  {
    path: "ref-data/configuration/default-values",
    component: DefaultValuesComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["administration"],
      envurl: environment.REFERENTIAL_API_URL,
      entity: "DefaultValuesConfigurationAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "ref-data/configuration/holidays-rule",
    component: HolidaysRuleComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["config"],
      envurl: environment.REFERENTIAL_API_URL,
      entity: "HolidaysRuleAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "ref-data/configuration/required-fields",
    component: RequiredFieldsComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["administration"],
      envurl: environment.REFERENTIAL_API_URL,
      entity: "CaRequiredFieldAudit",
    },
    resolve: {
      auditLabels: AuditLabelsResolver,
    },
  },
  {
    path: "ref-data/basic/:type",
    component: BasicComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: [],
      envurl: environment.REFERENTIAL_API_URL,
    },
  },
  {
    path: "ref-data/import",
    component: ImportComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["administration"],
    },
  },
  {
    path: "ref-data/seed",
    component: SeedComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.REFERENTIAL_PROJECT_NAME, areas: ["seed"] },
  },
  {
    path: "ref-data/tech-dashboard",
    component: TechnicalDashboardComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["administration"],
    },
  },
  {
    path: "ref-data/label-config",
    component: LabelConfigComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      path: environment.REFERENTIAL_API_URL + "/Configs",
      modelPath: environment.REFERENTIAL_API_URL + "/BaseModels",
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["administration"],
    },
  },
  {
    path: "ref-data/help",
    component: HelpComponent,
    canActivate: [AuthGuard],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
