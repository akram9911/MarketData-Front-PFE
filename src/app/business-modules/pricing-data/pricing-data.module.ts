import { BrowserModule } from "@angular/platform-browser";
import {
  NgModule,
  ModuleWithProviders,
  CUSTOM_ELEMENTS_SCHEMA,
} from "@angular/core";
import { FundingCurveComponent } from "./components/funding-curve/funding-curve.component";
import { SidebarComponent } from "./components/sidebar/sidebar.component";
import { AngularMaterialModule } from "src/app/modules/angular-material/angular-material.module";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";
import { HomeComponent } from "./components/home/home.component";
import { FundingCurveUSDService } from "./components/funding-curve/services/fundingcurve-usd.service";
import { FundingCurveJPYService } from "./components/funding-curve/services/fundingcurve-jpy.service";
import { FundingCurveAEDService } from "./components/funding-curve/services/fundingcurve-aed.service";
import { FundingCurveGBPService } from "./components/funding-curve/services/fundingcurve-gbp.service";
import { FundingCurveMADService } from "./components/funding-curve/services/fundingcurve-mad.service";
import { FundingCurveEURService } from "./components/funding-curve/services/fundingcurve-eur.service";
import { HttpClientModule } from "@angular/common/http";
import { CommonModule, DatePipe } from "@angular/common";
import { CUSTOM_DATE_FORMATS } from "src/app/core/common/consts";

import { DetailsComponent as FundingCurveDetailsComponet } from "./components/funding-curve/dialogs/details/details.component";
import { AuditComponent as FundingCurveAuditComponent } from "./components/funding-curve/dialogs/audit/audit.component";
import { EditComponent as FundingCurveEditComponent } from "./components/funding-curve/dialogs/edit/edit.component";
import { DeleteComponent as FundingCurveDeleteComponent } from "./components/funding-curve/dialogs/delete/delete.component";
import { AddComponent as FundingCurveAddComponent } from "./components/funding-curve/dialogs/add/add.component";

import { FundingCurveUSDAuditService } from "./components/funding-curve/services/audit/fundingcurveaudit-usd.service";
import { FundingCurveJPYAuditService } from "./components/funding-curve/services/audit/fundingcurveaudit-jpy.service";
import { FundingCurveAEDAuditService } from "./components/funding-curve/services/audit/fundingcurveaudit-aed.service";
import { FundingCurveGBPAuditService } from "./components/funding-curve/services/audit/fundingcurveaudit-gbp.service";
import { FundingCurveMADAuditService } from "./components/funding-curve/services/audit/fundingcurveaudit-mad.service";
import { FundingCurveEURAuditService } from "./components/funding-curve/services/audit/fundingcurveaudit-eur.service";
import { FxForwardComponent } from "./components/fx-forward/fx-forward.component";
import { AddComponent as FxForwardAddComponent } from "./components/fx-forward/dialogs/add/add.component";
import { EditComponent as FxForwardEditComponent } from "./components/fx-forward/dialogs/edit/edit.component";
import { DeleteComponent as FxForwardDeleteComponent } from "./components/fx-forward/dialogs/delete/delete.component";
import { AuditComponent as FxForwardAuditComponent } from "./components/fx-forward/dialogs/audit/audit.component";
import { DetailsComponent as FxForwardDetailsComponent } from "./components/fx-forward/dialogs/details/details.component";
import { CoreModule } from "src/app/core/core.module";

import { BamCurveComponent } from "./components/bam-curve/bam-curve.component";
import { DetailsComponent as BAMCurveDetailsComponent } from "./components/bam-curve/dialogs/details/details.component";
import { EditComponent as BAMCurveEditComponent } from "./components/bam-curve/dialogs/edit/edit.component";
import { AddComponent as BAMCurveAddComponent } from "./components/bam-curve/dialogs/add/add.component";
import { DeleteComponent as BAMCurveDeleteComponent } from "./components/bam-curve/dialogs/delete/delete.component";
import { AuditComponent as BAMCurveAuditComponent } from "./components/bam-curve/dialogs/audit/audit.component";

import { TenorComponent } from "./components/tenor/tenor.component";
import { AddComponent as TenorAddComponent } from "./components/tenor/dialogs/add/add.component";
import { DeleteComponent as TenorDeleteComponent } from "./components/tenor/dialogs/delete/delete.component";
import { EditComponent as TenorEditComponent } from "./components/tenor/dialogs/edit/edit.component";
import { AuditComponent as TenorAuditComponent } from "./components/tenor/dialogs/audit/audit.component";
import { DetailsComponent as TenorDetailsComponent } from "./components/tenor/dialogs/details/details.component";

// Tenor Configuration Component + Dialogs
import { TenorConfigComponent } from "./components/tenor-config/tenor-config.component";
import { DetailsComponent as TenorConfigDetailsComponent } from "./components/tenor-config/dialogs/details/details.component";
import { AddComponent as TenorConfigAddComponent } from "./components/tenor-config/dialogs/add/add.component";
import { EditComponent as TenorConfigEditComponent } from "./components/tenor-config/dialogs/edit/edit.component";
import { AuditComponent as TenorConfigAuditComponent } from "./components/tenor-config/dialogs/audit/audit.component";
import { DeleteComponent as TenorConfigDeleteComponent } from "./components/tenor-config/dialogs/delete/delete.component";
import { HelpComponent } from "./components/help/help.component";
import { JobMonitorComponent } from "./components/job-monitor/job-monitor.component";
import { HistoryComponent } from "./components/job-monitor/dialogs/history/history.component";
import { RescheduleComponent } from "./components/job-monitor/dialogs/reschedule/reschedule.component";
import { DetailsComponent as JobDetailsComponent } from "./components/job-monitor/dialogs/details/details.component";
import { MAT_DATE_FORMATS } from "@angular/material/core";
import { NgApexchartsModule } from "ng-apexcharts";
import { ZeroCouponComponent } from "./components/zero-coupon/zero-coupon.component";
import { DetailsComponent } from "./components/zero-coupon/dialogs/details/details.component";
import { AddComponent } from "./components/zero-coupon/dialogs/add/add.component";
import { EditComponent } from "./components/zero-coupon/dialogs/edit/edit.component";
import { BamCurveExtendedComponent } from "./components/bam-curve-extended/bam-curve-extended.component";
import { DetailsComponent as BCEDetailsComponent } from "./components/bam-curve-extended/dialogs/details/details.component";
import { AddComponent as BCEAddComponent } from "./components/bam-curve-extended/dialogs/add/add.component";
import { EditComponent as BCEEditComponent } from "./components/bam-curve-extended/dialogs/edit/edit.component";
import { IssuerSpreadComponent } from './components/issuer-spread/issuer-spread.component';
import { UpdateComponent } from './components/issuer-spread/dialogs/update/update.component';
import { BondSpreadSettingComponent } from './components/bond-spread-setting/bond-spread-setting.component';
import { UpdateComponent as BondSpreadSettingUpdateDialog } from './components/bond-spread-setting/dialogs/update/update.component';
import { DiscountedExchangeRateComponent } from './components/discounted-exchange-rate/discounted-exchange-rate.component';
import { HistoryGenerationComponent } from './components/history-generation/history-generation.component';
import { EuroBondZcSettingComponent } from './components/euro-bond-zc-setting/euro-bond-zc-setting.component';
import { UpdateComponent as EuroBondZcSettingUpdateDialog } from './components/euro-bond-zc-setting/dialogs/update/update.component';
import { PricingDataComponent } from "./pricing-data.component";
import { PricingDataRoutingModule } from "./pricing-data-routing.module";



@NgModule({
  declarations: [
    PricingDataComponent,
    FundingCurveComponent,
    SidebarComponent,
    HomeComponent,
    FundingCurveDetailsComponet,
    FundingCurveAuditComponent,
    FundingCurveEditComponent,
    FundingCurveDeleteComponent,
    FundingCurveAddComponent,
    FxForwardComponent,
    FxForwardAddComponent,
    FxForwardEditComponent,
    FxForwardDeleteComponent,
    FxForwardAuditComponent,
    FxForwardDetailsComponent,
    BamCurveComponent,
    BAMCurveDetailsComponent,
    BAMCurveEditComponent,
    BAMCurveAddComponent,
    BAMCurveDeleteComponent,
    BAMCurveAuditComponent,
    TenorComponent,
    TenorAddComponent,
    TenorDeleteComponent,
    TenorEditComponent,
    TenorAuditComponent,
    TenorDetailsComponent,
    TenorConfigComponent,
    TenorConfigDetailsComponent,
    TenorConfigAddComponent,
    TenorConfigEditComponent,
    TenorConfigAuditComponent,
    TenorConfigDeleteComponent,
    HelpComponent,
    JobMonitorComponent,
    HistoryComponent,
    RescheduleComponent,
    JobDetailsComponent,
    ZeroCouponComponent,
    DetailsComponent,
    AddComponent,
    EditComponent,
    BamCurveExtendedComponent,
    BCEDetailsComponent,
    BCEAddComponent,
    BCEEditComponent,
    IssuerSpreadComponent,
    UpdateComponent,
    BondSpreadSettingComponent,
    BondSpreadSettingUpdateDialog,
    DiscountedExchangeRateComponent,
    HistoryGenerationComponent,
    EuroBondZcSettingComponent,
    EuroBondZcSettingUpdateDialog
  ],
  imports: [
    CommonModule,
    HttpClientModule,
    PricingDataRoutingModule,
    CoreModule,
    NgApexchartsModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    DatePipe,
    { provide: MAT_DATE_FORMATS, useValue: CUSTOM_DATE_FORMATS },
    FundingCurveUSDService,
    FundingCurveJPYService,
    FundingCurveAEDService,
    FundingCurveGBPService,
    FundingCurveMADService,
    FundingCurveEURService,
    FundingCurveUSDAuditService,
    FundingCurveJPYAuditService,
    FundingCurveAEDAuditService,
    FundingCurveGBPAuditService,
    FundingCurveMADAuditService,
    FundingCurveEURAuditService,
  ],
})
export class PricingDataModule { }
