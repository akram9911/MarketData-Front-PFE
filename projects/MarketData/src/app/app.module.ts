import { BrowserModule } from "@angular/platform-browser";
import {
  NgModule,
  ModuleWithProviders,
  CUSTOM_ELEMENTS_SCHEMA,
} from "@angular/core";
import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { HttpClientModule } from "@angular/common/http";
import { CoreModule } from "src/app/core/core.module";
import { HomeComponent } from "./home/home.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { ConfigurationComponent } from "./configuration/configuration.component";
import { RatesComponent } from "./rates/rates.component";
import { EquityComponent } from "./equity/equity.component";
import { ForexComponent } from "./forex/forex.component";
import { BondComponent } from "./bond/bond.component";
import { DetailsComponent } from "./rates/dialogs/details/details.component";
import { JobsComponent } from "./jobs/jobs.component";
import { FieldMappingComponent } from "./field-mapping/field-mapping.component";
import { AddComponent as DSSAddComponent } from "./field-mapping/dialogs/add/add.component";
import { EditComponent as DSSEditComponent } from "./field-mapping/dialogs/edit/edit.component";
import { DeleteComponent as DSSDeleteComponent } from "./field-mapping/dialogs/delete/delete.component";
import { HistoryComponent as JobHistoryComponent } from "./jobs/dialogs/history/history.component";
import { DetailsComponent as JobDetailsComponent } from "./jobs/dialogs/details/details.component";
import { RescheduleComponent } from "./jobs/dialogs/reschedule/reschedule.component";
import { AuditComponent } from "./field-mapping/dialogs/audit/audit.component";
import { TransactionCurveSourceApiComponent } from "./transaction-curve-source-api/transaction-curve-source-api.component";
import { AddComponent as TCAddComponent } from "./transaction-curve-source-api/dialogs/add/add.component";
import { EditComponent as TCEditComponent } from "./transaction-curve-source-api/dialogs/edit/edit.component";
import { DeleteComponent as TCDeleteComponent } from "./transaction-curve-source-api/dialogs/delete/delete.component";
import { AuditComponent as TCAuditComponent } from "./transaction-curve-source-api/dialogs/audit/audit.component";
import { HelpComponent } from "./help/help.component";
import { IndexKpiComponent } from "./home/components/index-kpi/index-kpi.component";
import { StockKpiComponent } from "./home/components/stock-kpi/stock-kpi.component";
import { ForexKpiComponent } from "./home/components/forex-kpi/forex-kpi.component";
import { BasicComponent } from "./basic/basic.component";
import { BondConfigRicComponent } from "./configuration-rics/bond-config-ric/bond-config-ric.component";
import { CurveConfigRicComponent } from "./configuration-rics/curve-config-ric/curve-config-ric.component";
import { AddComponent } from "./configuration-rics/bond-config-ric/dialogs/add/add.component";
import { EditComponent } from "./configuration-rics/bond-config-ric/dialogs/edit/edit.component";
import { AuditComponent as BCRAudit } from "./configuration-rics/bond-config-ric/dialogs/audit/audit.component";
import { AddComponent as CCRAdd } from "./configuration-rics/curve-config-ric/dialogs/add/add.component";
import { EditComponent as CCREdit } from "./configuration-rics/curve-config-ric/dialogs/edit/edit.component";
import { AuditComponent as CCRAudit } from "./configuration-rics/curve-config-ric/dialogs/audit/audit.component";
import { DetailsComponent as CCRDetails } from "./configuration-rics/curve-config-ric/dialogs/details/details.component";
import { FixingConfigRicComponent } from "./configuration-rics/fixing-config-ric/fixing-config-ric.component";
import { AddComponent as FCRAdd } from "./configuration-rics/fixing-config-ric/dialogs/add/add.component";
import { EditComponent as FCREdit } from "./configuration-rics/fixing-config-ric/dialogs/edit/edit.component";
import { AuditComponent as FCRAudit } from "./configuration-rics/fixing-config-ric/dialogs/audit/audit.component";
import { DetailsComponent as FCRDetails } from "./configuration-rics/fixing-config-ric/dialogs/details/details.component";
import { ForexConfigRicComponent } from "./configuration-rics/forex-config-ric/forex-config-ric.component";
import { AddComponent as FoCRAdd } from "./configuration-rics/forex-config-ric/dialogs/add/add.component";
import { EditComponent as FoCREdit } from "./configuration-rics/forex-config-ric/dialogs/edit/edit.component";
import { AuditComponent as FoCRAudit } from "./configuration-rics/forex-config-ric/dialogs/audit/audit.component";
import { DetailsComponent as FoCRDetails } from "./configuration-rics/forex-config-ric/dialogs/details/details.component";
import { EquityConfigRicComponent } from "./configuration-rics/equity-config-ric/equity-config-ric.component";
import { AddComponent as ECRAdd } from "./configuration-rics/equity-config-ric/dialogs/add/add.component";
import { EditComponent as ECREdit } from "./configuration-rics/equity-config-ric/dialogs/edit/edit.component";
import { AuditComponent as ECRAudit } from "./configuration-rics/equity-config-ric/dialogs/audit/audit.component";
import { DetailsComponent as ECRDetails } from "./configuration-rics/equity-config-ric/dialogs/details/details.component";
import { DetailsComponent as BondDetails } from "./bond/dialogs/details/details.component";
import { DetailsComponent as EquityDetails } from "./equity/dialogs/details/details.component";
import { DetailsComponent as ForexDetails } from "./forex/dialogs/details/details.component";
import { environment } from "src/environments/environment";
import { NgApexchartsModule } from "ng-apexcharts";
import { IndexChartComponent } from "./charts/index-chart/index-chart.component";
import { ImportCurveComponent } from './import-curve/import-curve.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    SidebarComponent,
    ConfigurationComponent,
    RatesComponent,
    EquityComponent,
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
    AppRoutingModule,
    CoreModule,
    NgApexchartsModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}

@NgModule({})
export class MarketDataSharedModule {
  static forRoot(): ModuleWithProviders<AppModule> {
    return {
      ngModule: AppModule,
      providers: [],
    };
  }
}
