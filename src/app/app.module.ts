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
import { PricingDataSharedModule } from "projects/PricingData/src/app/app.module";
import { QuantitativeResearchSharedModule } from "projects/QuantitativeResearch/src/app/app.module";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { DataSharedModule } from "projects/Data/src/app/app.module";
import { ReferentialDataSharedModule } from "projects/ReferentialData/src/app/app.module";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { MAT_SNACK_BAR_DATA } from "@angular/material";
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { JwtInterceptor } from "./auth/_helpers/jwt.interceptor";
import { ErrorInterceptor } from "./auth/_helpers/error.interceptor";
import { MarketDataSharedModule } from "projects/MarketData/src/app/app.module";
import { DealsSharedModule } from "projects/Deals/src/app/app.module";
import { SecuritySharedModule } from "projects/Security/src/app/app.module";
import { BasicCRUDComponent } from "./core/ui/components/basic-crud/basic-crud.component";
import { EditorModule } from "@tinymce/tinymce-angular";
import { DocumentationSharedModule } from "projects/Documentation/src/app/app.module";
import { MainModule } from "./modules/main/main.module";
import { AuthModule } from "./auth/auth.module";
import { EnvService } from "./core/services/settings/env.service";
import { NgApexchartsModule } from "ng-apexcharts";
import { ExampleComponent } from "./apex/example/example.component";
import { CoreModule } from "./core/core.module";

@NgModule({
  declarations: [AppComponent, BasicCRUDComponent, ExampleComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    //Main Modules
    CoreModule,
    MainModule,
    AuthModule,
    NgbModule,
    EditorModule,
    // Shared Project Modules
    PricingDataSharedModule,
    QuantitativeResearchSharedModule,
    ReferentialDataSharedModule,
    MarketDataSharedModule,
    DealsSharedModule,
    SecuritySharedModule,
    SolutionsSharedModule,
    DocumentationSharedModule,
    DataSharedModule,
    AnalyticsSharedModule,
    NgApexchartsModule,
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
