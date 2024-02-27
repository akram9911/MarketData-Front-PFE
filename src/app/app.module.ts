import { SolutionsSharedModule } from "./../../projects/Solutions/src/app/app.module";
import { AnalyticsSharedModule } from "./../../projects/Analytics/src/app/app.module";
import { BrowserModule } from "@angular/platform-browser";
import {
  NgModule,
  CUSTOM_ELEMENTS_SCHEMA,
  APP_INITIALIZER,
} from "@angular/core";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { QuantitativeResearchSharedModule } from "projects/QuantitativeResearch/src/app/app.module";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { DataSharedModule } from "projects/Data/src/app/app.module";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { JwtInterceptor } from "./auth/_helpers/jwt.interceptor";
import { ErrorInterceptor } from "./auth/_helpers/error.interceptor";
import { DealsSharedModule } from "projects/Deals/src/app/app.module";
import { SecuritySharedModule } from "projects/Security/src/app/app.module";
import { PswCRUDComponent } from "./core/ui/components/psw-crud/psw-crud.component";
import { EditorModule } from "@tinymce/tinymce-angular";
import { DocumentationSharedModule } from "projects/Documentation/src/app/app.module";
import { AuthModule } from "./auth/auth.module";
import { EnvService } from "./core/services/settings/env.service";
import { NgApexchartsModule } from "ng-apexcharts";
import { CoreModule } from "./core/core.module";
import { MAT_LEGACY_SNACK_BAR_DATA as MAT_SNACK_BAR_DATA } from "@angular/material/legacy-snack-bar";
import { StoreModule } from "@ngrx/store";
import { reducers } from "./store/app.state";
import { CacheInterceptor } from "./core/interceptors/cache.interceptor";
import { PricingDataModule } from "./business-modules/pricing-data/pricing-data.module";
import { MarketDataModule } from "./business-modules/market-data/market-data.module";
import { ReferentialDataModule } from "./business-modules/referential-data/referential-data.module";
import { BusinessWorkspaceModule } from "./business-modules/business-workspace/business-workspace.module";
import { MainModule } from "./business-modules/main/main.module";

@NgModule({
  declarations: [AppComponent, PswCRUDComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    // Main Modules
    CoreModule,
    MainModule,
    AuthModule,
    NgbModule,
    EditorModule,
    NgApexchartsModule,

    // Shared Project Modules
    PricingDataModule,
    MarketDataModule,
    ReferentialDataModule,

    QuantitativeResearchSharedModule,
    DealsSharedModule,
    SecuritySharedModule,
    SolutionsSharedModule,
    DocumentationSharedModule,
    DataSharedModule,
    AnalyticsSharedModule,

    //CDGK Modules
    BusinessWorkspaceModule,

    StoreModule.forRoot(reducers, {})
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: CacheInterceptor,
      multi: true,
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true,
    },
    {
      provide: APP_INITIALIZER,
      useFactory: (setting: EnvService) =>
        function () {
          return setting.getSetting();
        },
      deps: [EnvService],
      multi: true,
    },
    { provide: MAT_SNACK_BAR_DATA, useValue: {} },
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
