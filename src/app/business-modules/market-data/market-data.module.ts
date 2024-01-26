import { BrowserModule } from "@angular/platform-browser";
import {
  NgModule,
  ModuleWithProviders,
  CUSTOM_ELEMENTS_SCHEMA,
} from "@angular/core";
import { MarketDataRoutingModule } from "./market-data-routing.module";
import { HttpClientModule } from "@angular/common/http";
import { CoreModule } from "src/app/core/core.module";
import { HomeComponent } from "./components/home/home.component";
import { SidebarComponent } from "./sidebar/components/sidebar.component";
import { ConfigurationComponent } from "./components/configuration/configuration.component";
import { RatesComponent } from "./rates/components/rates.component";
import { EquityComponent } from "./components/equity/equity.component";
import { OpcvmComponent } from "./opcvm/components/opcvm.component";
import { ForexComponent } from "./components/forex/forex.component";
import { BondComponent } from "./components/bond/bond.component";
import { DetailsComponent } from "./rates/components/dialogs/details/details.component";
import { JobsComponent } from "./components/jobs/jobs.component";
import { FieldMappingComponent } from "./components/field-mapping/field-mapping.component";
import { AddComponent as DSSAddComponent } from "./components/field-mapping/dialogs/add/add.component";
import { EditComponent as DSSEditComponent } from "./components/field-mapping/dialogs/edit/edit.component";
import { DeleteComponent as DSSDeleteComponent } from "./components/field-mapping/dialogs/delete/delete.component";
import { HistoryComponent as JobHistoryComponent } from "./components/jobs/dialogs/history/history.component";
import { DetailsComponent as JobDetailsComponent } from "./components/jobs/dialogs/details/details.component";
import { RescheduleComponent } from "./components/jobs/dialogs/reschedule/reschedule.component";
import { AuditComponent } from "./components/field-mapping/dialogs/audit/audit.component";
import { TransactionCurveSourceApiComponent } from "./transaction-curve-source-api/components/transaction-curve-source-api.component";
import { AddComponent as TCAddComponent } from "./transaction-curve-source-api/components/dialogs/add/add.component";
import { EditComponent as TCEditComponent } from "./transaction-curve-source-api/components/dialogs/edit/edit.component";
import { DeleteComponent as TCDeleteComponent } from "./transaction-curve-source-api/components/dialogs/delete/delete.component";
import { AuditComponent as TCAuditComponent } from "./transaction-curve-source-api/components/dialogs/audit/audit.component";
import { HelpComponent } from "./components/help/help.component";
import { IndexKpiComponent } from "./components/home/components/index-kpi/index-kpi.component";
import { StockKpiComponent } from "./components/home/components/stock-kpi/stock-kpi.component";
import { ForexKpiComponent } from "./components/home/components/forex-kpi/forex-kpi.component";
import { BasicComponent } from "./components/basic/basic.component";
import { BondConfigRicComponent } from "./components/configuration-rics/bond-config-ric/bond-config-ric.component";
import { CurveConfigRicComponent } from "./components/configuration-rics/curve-config-ric/curve-config-ric.component";
import { AddComponent } from "./components/configuration-rics/bond-config-ric/dialogs/add/add.component";
import { EditComponent } from "./components/configuration-rics/bond-config-ric/dialogs/edit/edit.component";
import { AuditComponent as BCRAudit } from "./components/configuration-rics/bond-config-ric/dialogs/audit/audit.component";
import { AddComponent as CCRAdd } from "./components/configuration-rics/curve-config-ric/dialogs/add/add.component";
import { EditComponent as CCREdit } from "./components/configuration-rics/curve-config-ric/dialogs/edit/edit.component";
import { AuditComponent as CCRAudit } from "./components/configuration-rics/curve-config-ric/dialogs/audit/audit.component";
import { DetailsComponent as CCRDetails } from "./components/configuration-rics/curve-config-ric/dialogs/details/details.component";
import { FixingConfigRicComponent } from "./components/configuration-rics/fixing-config-ric/fixing-config-ric.component";
import { AddComponent as FCRAdd } from "./components/configuration-rics/fixing-config-ric/dialogs/add/add.component";
import { EditComponent as FCREdit } from "./components/configuration-rics/fixing-config-ric/dialogs/edit/edit.component";
import { AuditComponent as FCRAudit } from "./components/configuration-rics/fixing-config-ric/dialogs/audit/audit.component";
import { DetailsComponent as FCRDetails } from "./components/configuration-rics/fixing-config-ric/dialogs/details/details.component";
import { ForexConfigRicComponent } from "./components/configuration-rics/forex-config-ric/forex-config-ric.component";
import { AddComponent as FoCRAdd } from "./components/configuration-rics/forex-config-ric/dialogs/add/add.component";
import { EditComponent as FoCREdit } from "./components/configuration-rics/forex-config-ric/dialogs/edit/edit.component";
import { AuditComponent as FoCRAudit } from "./components/configuration-rics/forex-config-ric/dialogs/audit/audit.component";
import { DetailsComponent as FoCRDetails } from "./components/configuration-rics/forex-config-ric/dialogs/details/details.component";
import { EquityConfigRicComponent } from "./components/configuration-rics/equity-config-ric/equity-config-ric.component";
import { AddComponent as ECRAdd } from "./components/configuration-rics/equity-config-ric/dialogs/add/add.component";
import { EditComponent as ECREdit } from "./components/configuration-rics/equity-config-ric/dialogs/edit/edit.component";
import { AuditComponent as ECRAudit } from "./components/configuration-rics/equity-config-ric/dialogs/audit/audit.component";
import { DetailsComponent as ECRDetails } from "./components/configuration-rics/equity-config-ric/dialogs/details/details.component";
import { DetailsComponent as BondDetails } from "./components/bond/dialogs/details/details.component";
import { DetailsComponent as EquityDetails } from "./components/equity/dialogs/details/details.component";
import { DetailsComponent as ForexDetails } from "./components/forex/dialogs/details/details.component";
import { NgApexchartsModule } from "ng-apexcharts";
import { IndexChartComponent } from "./components/charts/index-chart/index-chart.component";
import { ImportCurveComponent } from './components/import-curve/import-curve.component';

@NgModule({
  declarations: [
    HomeComponent,
    SidebarComponent,
    ConfigurationComponent,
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
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    MarketDataRoutingModule,
    NgApexchartsModule,
    CoreModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [],
})
export class MarketDataModule {}
