import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./home/components/home.component";
import { SidebarComponent } from "./sidebar/components/sidebar.component";
import { ConfigurationComponent } from "./configuration/components/configuration.component";
import { RatesComponent } from "./rates/components/rates.component";
import { EquityComponent } from "./equity/components/equity.component";
import { OpcvmComponent } from "./opcvm/components/opcvm.component";
import { ForexComponent } from "./forex/components/forex.component";
import { BondComponent } from "./bond/components/bond.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { JobsComponent } from "./jobs/components/jobs.component";
import { FieldMappingComponent } from "./field-mapping/components/field-mapping.component";
import { TransactionCurveSourceApiComponent } from "./transaction-curve-source-api/components/transaction-curve-source-api.component";
import { HelpComponent } from "./help/components/help.component";
import { BasicComponent } from "./basic/components/basic.component";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { BondConfigRicComponent } from "./configuration-rics/bond-config-ric/components/bond-config-ric.component";
import { CurveConfigRicComponent } from "./configuration-rics/curve-config-ric/components/curve-config-ric.component";
import { FixingConfigRicComponent } from "./configuration-rics/fixing-config-ric/components/fixing-config-ric.component";
import { ForexConfigRicComponent } from "./configuration-rics/forex-config-ric/components/forex-config-ric.component";
import { EquityConfigRicComponent } from "./configuration-rics/equity-config-ric/components/equity-config-ric.component";
import { LabelConfigComponent } from "src/app/core/ui/components/label-config/label-config.component";
import { environment } from "src/environments/environment";
import { CONSTS } from "src/environments/environment.consts";
import { ImportCurveComponent } from "./import-curve/components/import-curve.component";
import { AvailabilityGuard } from "src/app/auth/_helpers/availability.guard";
import { ImportComponent } from "./import/components/import.component";
import { SenegalYieldCurvesComponent } from "./senegal-yield-curves/senegal-yield-curves.component";
// ajout import 
import { PricingHistoryGenerationComponent } from "./pricing-history/components/pricing-history-generation/pricing-history-generation.component";
import { AiAnalysisComponent } from "./ai-analysis/components/ai-analysis";
import { ConfigurationHeureComponent } from "./configuration-heure/components/configuration-heure";

const routes: Routes = [
  {
    path: "market-data",
    canActivate: [],
    data: { project: CONSTS.MARKET_PROJECT_NAME, areas: [] },
    children: [
      {
        path: "",
        title:"",
        canActivate: [AuthGuard, ClaimGuard],
        children: [
          {
            path: "home",
            component: HomeComponent,
          },

          {
  path: "ai-analysis",
  component: AiAnalysisComponent,
  data: { project: CONSTS.MARKET_PROJECT_NAME, areas: ["config"] },
},
{
  path: "configuration-heure",
  component: ConfigurationHeureComponent
},
          {
            path: "configuration",
            component: ConfigurationComponent,
            data: { project: CONSTS.MARKET_PROJECT_NAME, areas: ["config"] },
          },
          {
            path: "rates/:curveType",
            component: RatesComponent,
          },
          {
            path: "equities/:type",
            component: EquityComponent,
          },
          {
            path: "opcvm",
            component: OpcvmComponent,
          },
          {
            path: "senegal-yield-curves",
            component: SenegalYieldCurvesComponent,
            data: { project: CONSTS.MARKET_PROJECT_NAME, areas: ["config"] },
          },
          {
            path: "forex/:type",
            component: ForexComponent,
          },
          {
            path: "bond",
            component: BondComponent,
          },

          // ajout children 
          {
            path: "configuration/pricing-history",
            component: PricingHistoryGenerationComponent
          },
          {
  path: "configuration-heure",
  component: ConfigurationHeureComponent
},
          {
            path: "jobs",
            component: JobsComponent,
            data: { project: CONSTS.MARKET_PROJECT_NAME, areas: ["config"] },
          },
          {
            path: "transaction-curve-source-api",
            component: TransactionCurveSourceApiComponent,
            data: {
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
              envurl: environment.MARKET_API_URL,
              entity: "TransactionCurveAudit",
            },
          },
          {
            path: "dss-fields",
            component: FieldMappingComponent,
            data: {
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
              envurl: environment.MARKET_API_URL,
              entity: "DssFieldAudit",
            },
          },
          
          {
            path: "basic/:type",
            component: BasicComponent,
          },
          {
            path: "config-ric/bonds",
            component: BondConfigRicComponent,
            data: {
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
              envurl: environment.MARKET_API_URL,
              entity: "BondAudit",
            },
          },
          {
            path: "config-ric/curves",
            component: CurveConfigRicComponent,
            data: {
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
              envurl: environment.MARKET_API_URL,
            },
          },
          {
            path: "config-ric/fixings",
            component: FixingConfigRicComponent,
            data: {
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
              envurl: environment.MARKET_API_URL,
            },
          },
          {
            path: "config-ric/forexes",
            component: ForexConfigRicComponent,
            data: {
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
              envurl: environment.MARKET_API_URL,
            },
          },
          {
            path: "config-ric/equities",
            component: EquityConfigRicComponent,
            data: {
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
              envurl: environment.MARKET_API_URL,
            },
          },
          {
            path: "label-config",
            component: LabelConfigComponent,
            data: {
              path: environment.MARKET_API_URL + "/Configs",
              modelPath: environment.MARKET_API_URL + "/BaseModels",
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
            },
          },
          {
            path: "market-data/import-curve",
            component: ImportCurveComponent,
            data: {
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
            },
          },
          {
            path: "import-data",
            component: ImportComponent,
            data: {
              project: CONSTS.MARKET_PROJECT_NAME,
              areas: ["config"],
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
  imports: [RouterModule.forRoot(routes, {})],
  exports: [RouterModule],
})
export class MarketDataRoutingModule {}
