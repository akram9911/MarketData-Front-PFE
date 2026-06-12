import { BrowserModule } from "@angular/platform-browser";
import {
  NgModule,
  ModuleWithProviders,
  CUSTOM_ELEMENTS_SCHEMA,
} from "@angular/core";
import { MarketDataRoutingModule } from "./market-data-routing.module";
import { HttpClientModule } from "@angular/common/http";
import { CoreModule } from "src/app/core/core.module";
import { HomeComponent } from "./home/components/home.component";
import { SidebarComponent } from "./sidebar/components/sidebar.component";
import { ConfigurationComponent } from "./configuration/components/configuration.component";
import { RatesComponent } from "./rates/components/rates.component";
import { EquityComponent } from "./equity/components/equity.component";
import { OpcvmComponent } from "./opcvm/components/opcvm.component";
import { ForexComponent } from "./forex/components/forex.component";
import { BondComponent } from "./bond/components/bond.component";
import { DetailsComponent } from "./rates/components/dialogs/details/details.component";
import { JobsComponent } from "./jobs/components/jobs.component";
import { FieldMappingComponent } from "./field-mapping/components/field-mapping.component";
import { AddComponent as DSSAddComponent } from "./field-mapping/components/dialogs/add/add.component";
import { EditComponent as DSSEditComponent } from "./field-mapping/components/dialogs/edit/edit.component";
import { DeleteComponent as DSSDeleteComponent } from "./field-mapping/components/dialogs/delete/delete.component";
import { HistoryComponent as JobHistoryComponent } from "./jobs/components/dialogs/history/history.component";
import { DetailsComponent as JobDetailsComponent } from "./jobs/components/dialogs/details/details.component";
import { RescheduleComponent } from "./jobs/components/dialogs/reschedule/reschedule.component";
import { AuditComponent } from "./field-mapping/components/dialogs/audit/audit.component";
import { TransactionCurveSourceApiComponent } from "./transaction-curve-source-api/components/transaction-curve-source-api.component";
import { AddComponent as TCAddComponent } from "./transaction-curve-source-api/components/dialogs/add/add.component";
import { EditComponent as TCEditComponent } from "./transaction-curve-source-api/components/dialogs/edit/edit.component";
import { DeleteComponent as TCDeleteComponent } from "./transaction-curve-source-api/components/dialogs/delete/delete.component";
import { AuditComponent as TCAuditComponent } from "./transaction-curve-source-api/components/dialogs/audit/audit.component";
import { HelpComponent } from "./help/components/help.component";
import { IndexKpiComponent } from "./home/index-kpi/components/index-kpi.component";
import { StockKpiComponent } from "./home/stock-kpi/components/stock-kpi.component";
import { ForexKpiComponent } from "./home/forex-kpi/components/forex-kpi.component";
import { BasicComponent } from "./basic/components/basic.component";
import { BondConfigRicComponent } from "./configuration-rics/bond-config-ric/components/bond-config-ric.component";
import { CurveConfigRicComponent } from "./configuration-rics/curve-config-ric/components/curve-config-ric.component";
import { AddComponent } from "./configuration-rics/bond-config-ric/components/dialogs/add/add.component";
import { EditComponent } from "./configuration-rics/bond-config-ric/components/dialogs/edit/edit.component";
import { AuditComponent as BCRAudit } from "./configuration-rics/bond-config-ric/components/dialogs/audit/audit.component";
import { AddComponent as CCRAdd } from "./configuration-rics/curve-config-ric/components/dialogs/add/add.component";
import { EditComponent as CCREdit } from "./configuration-rics/curve-config-ric/components/dialogs/edit/edit.component";
import { AuditComponent as CCRAudit } from "./configuration-rics/curve-config-ric/components/dialogs/audit/audit.component";
import { DetailsComponent as CCRDetails } from "./configuration-rics/curve-config-ric/components/dialogs/details/details.component";
import { FixingConfigRicComponent } from "./configuration-rics/fixing-config-ric/components/fixing-config-ric.component";
import { AddComponent as FCRAdd } from "./configuration-rics/fixing-config-ric/components/dialogs/add/add.component";
import { EditComponent as FCREdit } from "./configuration-rics/fixing-config-ric/components/dialogs/edit/edit.component";
import { AuditComponent as FCRAudit } from "./configuration-rics/fixing-config-ric/components/dialogs/audit/audit.component";
import { DetailsComponent as FCRDetails } from "./configuration-rics/fixing-config-ric/components/dialogs/details/details.component";
import { ForexConfigRicComponent } from "./configuration-rics/forex-config-ric/components/forex-config-ric.component";
import { AddComponent as FoCRAdd } from "./configuration-rics/forex-config-ric/components/dialogs/add/add.component";
import { EditComponent as FoCREdit } from "./configuration-rics/forex-config-ric/components/dialogs/edit/edit.component";
import { AuditComponent as FoCRAudit } from "./configuration-rics/forex-config-ric/components/dialogs/audit/audit.component";
import { DetailsComponent as FoCRDetails } from "./configuration-rics/forex-config-ric/components/dialogs/details/details.component";
import { EquityConfigRicComponent } from "./configuration-rics/equity-config-ric/components/equity-config-ric.component";
import { AddComponent as ECRAdd } from "./configuration-rics/equity-config-ric/components/dialogs/add/add.component";
import { EditComponent as ECREdit } from "./configuration-rics/equity-config-ric/components/dialogs/edit/edit.component";
import { AuditComponent as ECRAudit } from "./configuration-rics/equity-config-ric/components/dialogs/audit/audit.component";
import { DetailsComponent as ECRDetails } from "./configuration-rics/equity-config-ric/components/dialogs/details/details.component";
import { DetailsComponent as BondDetails } from "./bond/components/dialogs/details/details.component";
import { DetailsComponent as EquityDetails } from "./equity/components/dialogs/details/details.component";
import { DetailsComponent as ForexDetails } from "./forex/components/dialogs/details/details.component";
import { NgApexchartsModule } from "ng-apexcharts";
import { IndexChartComponent } from "./charts/components/index-chart/index-chart.component";
import { ImportCurveComponent } from './import-curve/components/import-curve.component';
import { ImportComponent } from "./import/components/import.component";
import { PricingHistoryGenerationComponent } from './pricing-history/components/pricing-history-generation/pricing-history-generation.component';
import { SenegalYieldCurvesComponent } from "./senegal-yield-curves/senegal-yield-curves.component";
import { FormsModule } from "@angular/forms";
import { AiAnalysisComponent } from "./ai-analysis/components/ai-analysis";


import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ConfigurationHeureComponent } from "./configuration-heure/components/configuration-heure";

@NgModule({
  declarations: [
    HomeComponent,
    SidebarComponent,
    AiAnalysisComponent,
    ConfigurationComponent,
    ConfigurationHeureComponent,
    RatesComponent,
    EquityComponent,
    OpcvmComponent,
    ForexComponent,
    BondComponent,
    DetailsComponent,
    JobsComponent,
    FieldMappingComponent,
    DSSAddComponent,
    DSSEditComponent,
    DSSDeleteComponent,
    JobHistoryComponent,
    JobDetailsComponent,
    RescheduleComponent,
    AuditComponent,
    TransactionCurveSourceApiComponent,
    TCAddComponent,
    TCEditComponent,
    TCDeleteComponent,
    TCAuditComponent,
    HelpComponent,
    IndexKpiComponent,
    StockKpiComponent,
    ForexKpiComponent,
    BasicComponent,
    BondConfigRicComponent,
    CurveConfigRicComponent,
    AddComponent,
    EditComponent,
    BCRAudit,
    CCRAdd,
    CCREdit,
    CCRAudit,
    CCRDetails,
    FCRAdd,
    FCREdit,
    FCRAudit,
    FCRDetails,
    FoCRAdd,
    FoCREdit,
    FoCRAudit,
    FoCRDetails,
    ECRAdd,
    ECREdit,
    ECRAudit,
    ECRDetails,
    FixingConfigRicComponent,
    ForexConfigRicComponent,
    EquityConfigRicComponent,
    BondDetails,
    EquityDetails,
    ForexDetails,
    IndexChartComponent,
    ImportCurveComponent,
    ImportComponent,
    PricingHistoryGenerationComponent,
    SenegalYieldCurvesComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule, 
    MarketDataRoutingModule,
    NgApexchartsModule,
    CoreModule,
    MatIconModule,
  MatCardModule,
  MatSelectModule,
  MatFormFieldModule,
  MatInputModule,
  MatCheckboxModule,
  MatButtonModule,
  MatProgressSpinnerModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [],
})
export class MarketDataModule {}
