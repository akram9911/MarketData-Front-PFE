import { SeedBondsComponent } from "./seed/components/dialogs/seed-bonds/seed-bonds.component";
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { SidebarComponent } from "./sidebar/components/sidebar.component";
import { HomeComponent } from "./home/components/home.component";
import { BondsComponent } from "./bonds/components/bonds.component";
import { EntitiesComponent } from "./entities/components/entities.component";
import { BasicComponent } from "./basic/components/basic.component";
import { ActionsComponent } from "./actions/components/actions.component";
import { CorporateActionComponent } from "./corporate-action/components/corporate-action.component";
import { DefaultValuesComponent } from "./configuration/default-values/components/default-values.component";
import { HolidaysRuleComponent } from "./configuration/holidays-rule/components/holidays-rule.component";
import { RequiredFieldsComponent } from "./configuration/required-fields/components/required-fields.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { HelpComponent } from "./help/components/help.component";
import { ImportComponent } from "./import/components/import.component";
import { SeedComponent } from "./seed/components/seed.component";
import { TechnicalDashboardComponent } from "./technical-dashboard/components/technical-dashboard.component";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { environment } from "src/environments/environment";
import { CONSTS } from "src/environments/environment.consts";
import { AvailabilityGuard } from "src/app/auth/_helpers/availability.guard";
import { OpcvmComponent } from "./opcvm/components/opcvm.component";
import { IndicesComponent } from "./indices/components/indices.component";
import { TenorComponent } from "./Tenors/components/tenor.component";
import { DividendesComponent } from "./dividendes/components/dividendes.component";
import { NotificationRecipientsComponent } from "./configuration/notification-recipients/components/notification-recipients.component";


const routes: Routes = [
  {
    path: "referential",
    canActivate: [],
    data: {
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: [],
      envurl: environment.REFERENTIAL_API_URL,
    },
    children: [
      {
        path: "",
        title:"",
        canActivate: [AuthGuard, ClaimGuard],
        children: [
          {
            path: "home",
            canActivate: [AuthGuard, ClaimGuard],
            component: HomeComponent,
          },
         { 
            path: "bonds",
            component: BondsComponent,
          },

          {
            path: "actions",
            component: ActionsComponent,
          },
          {
            path: "dividendes",
            component: DividendesComponent,
          },
         { 
            path: "indices",
            component: IndicesComponent,
          },
          {
            path: "opcvm",
            component: OpcvmComponent,
          },
          {
            path: "ost",
            component: CorporateActionComponent,
          },
          {
            path: "tenor",
            component: TenorComponent,
          },
          {
            path: "tiers",
            component: EntitiesComponent,
          },
          {
            path: "configuration",
            children: [
              {
                path: "default-values",
                component: DefaultValuesComponent,
                data: {
                  project: CONSTS.REFERENTIAL_PROJECT_NAME,
                  areas: ["administration"],
                  envurl: environment.REFERENTIAL_API_URL,
                  entity: "DefaultValuesConfigurationAudit",
                },
              },
              {
                path: "holidays-rule",
                component: HolidaysRuleComponent,
                data: {
                  project: CONSTS.REFERENTIAL_PROJECT_NAME,
                  areas: ["config"],
                  envurl: environment.REFERENTIAL_API_URL,
                  entity: "HolidaysRuleAudit",
                },
              },
              {
                path: "required-fields",
                component: RequiredFieldsComponent,
                data: {
                  project: CONSTS.REFERENTIAL_PROJECT_NAME,
                  areas: ["administration"],
                  envurl: environment.REFERENTIAL_API_URL,
                  entity: "CaRequiredFieldAudit",
                },
              },
              {
                path: "notification-recipients",
                component: NotificationRecipientsComponent,
                data: {
                  project: CONSTS.REFERENTIAL_PROJECT_NAME,
                  areas: ["administration"],
                  envurl: environment.REFERENTIAL_API_URL,
                  entity: "NotificationRecipientAudit",
                },
              },
            ],
          },
          {
            path: "basic/:type",
            component: BasicComponent,
          },
          {
            path: "import",
            component: ImportComponent,
            data: {
              project: CONSTS.REFERENTIAL_PROJECT_NAME,
              areas: ["administration"],
            },
          },
          {
            path: "seed",
            component: SeedComponent,
            data: { project: CONSTS.REFERENTIAL_PROJECT_NAME, areas: ["seed"] },
          },
          {
            path: "tech-dashboard",
            component: TechnicalDashboardComponent,
            data: {
              project: CONSTS.REFERENTIAL_PROJECT_NAME,
              areas: ["administration"],
            },
          },
          {
            path: "label-config",
            component: LabelConfigComponent,
            data: {
              path: environment.REFERENTIAL_API_URL + "/Configs",
              modelPath: environment.REFERENTIAL_API_URL + "/BaseModels",
              project: CONSTS.REFERENTIAL_PROJECT_NAME,
              areas: ["administration"],
            },
          },
          {
            path: "help",
            component: HelpComponent,
          },
          {
            path: "",
            component: SidebarComponent,
            outlet: "sidebar",
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { })],
  exports: [RouterModule],
})
export class ReferentialDataRoutingModule {}
