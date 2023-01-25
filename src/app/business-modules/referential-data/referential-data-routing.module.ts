import { SeedBondsComponent } from "./components/seed/dialogs/seed-bonds/seed-bonds.component";
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { SidebarComponent } from "./components/sidebar/sidebar.component";
import { HomeComponent } from "./components/home/home.component";
import { BondsComponent } from "./components/bonds/bonds.component";
import { EntitiesComponent } from "./components/entities/entities.component";
import { BasicComponent } from "./components/basic/basic.component";
import { ActionsComponent } from "./components/actions/actions.component";
import { CorporateActionComponent } from "./components/corporate-action/corporate-action.component";
import { DefaultValuesComponent } from "./components/configuration/default-values/default-values.component";
import { HolidaysRuleComponent } from "./components/configuration/holidays-rule/holidays-rule.component";
import { RequiredFieldsComponent } from "./components/configuration/required-fields/required-fields.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { HelpComponent } from "./components/help/help.component";
import { ImportComponent } from "./components/import/import.component";
import { SeedComponent } from "./components/seed/seed.component";
import { TechnicalDashboardComponent } from "./components/technical-dashboard/technical-dashboard.component";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { environment } from "src/environments/environment";
import { CONSTS } from "src/environments/environment.consts";

const routes: Routes = [
  {
    path: "ref-data-sidebar",
    component: SidebarComponent,
  },
  {
    path: "ref-data/home",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.REFERENTIAL_PROJECT_NAME, areas: [] },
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
    path: "ref-data/bonds",
    children: [
      {
        path: "",
        component: BondsComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: [],
      envurl: environment.REFERENTIAL_API_URL,
    },
  },
  {
    path: "ref-data/actions",
    children: [
      {
        path: "",
        component: ActionsComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: [],
      envurl: environment.REFERENTIAL_API_URL,
    },
  },
  {
    path: "ref-data/ost",
    children: [
      {
        path: "",
        component: CorporateActionComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: [],
      envurl: environment.REFERENTIAL_API_URL,
    },
  },
  {
    path: "ref-data/tiers",
    children: [
      {
        path: "",
        component: EntitiesComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.REFERENTIAL_PROJECT_NAME, areas: [] },
  },
  {
    path: "ref-data/configuration/default-values",
    children: [
      {
        path: "",
        component: DefaultValuesComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["administration"],
      envurl: environment.REFERENTIAL_API_URL,
      entity: "DefaultValuesConfigurationAudit",
    },
  },
  {
    path: "ref-data/configuration/holidays-rule",
    children: [
      {
        path: "",
        component: HolidaysRuleComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["config"],
      envurl: environment.REFERENTIAL_API_URL,
      entity: "HolidaysRuleAudit",
    },
  },
  {
    path: "ref-data/configuration/required-fields",
    children: [
      {
        path: "",
        component: RequiredFieldsComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["administration"],
      envurl: environment.REFERENTIAL_API_URL,
      entity: "CaRequiredFieldAudit",
    },
  },
  {
    path: "ref-data/basic/:type",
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
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: [],
      envurl: environment.REFERENTIAL_API_URL,
    },
  },
  {
    path: "ref-data/import",
    children: [
      {
        path: "",
        component: ImportComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["administration"],
    },
  },
  {
    path: "ref-data/seed",
    children: [
      {
        path: "",
        component: SeedComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.REFERENTIAL_PROJECT_NAME, areas: ["seed"] },
  },
  {
    path: "ref-data/tech-dashboard",
    children: [
      {
        path: "",
        component: TechnicalDashboardComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
    canActivate: [AuthGuard, ClaimGuard],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: ["administration"],
    },
  },
  {
    path: "ref-data/label-config",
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
    canActivate: [AuthGuard],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: "legacy" })],
  exports: [RouterModule],
})
export class ReferentialDataRoutingModule {}
