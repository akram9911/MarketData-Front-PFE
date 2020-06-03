import { BrowserModule } from "@angular/platform-browser";
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { PricingDataSharedModule } from "projects/PricingData/src/app/app.module";
import { QuantitativeResearchSharedModule } from "projects/QuantitativeResearch/src/app/app.module";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { HeaderComponent } from "./header/header.component";
import { AngularMaterialModule } from "./angular-material.module";
import { FooterComponent } from "./footer/footer.component";

import { MatTableExporterModule } from "mat-table-exporter";
import { NgxChartsModule } from "@swimlane/ngx-charts";
import { HomeComponent } from "./home/home.component";
import { CoreModule } from "./core/core.module";
import { MatCarouselModule } from "@ngmodule/material-carousel";
import { AppsSharedModule } from "projects/apps/src/app/app.module";
import { DataSharedModule } from "projects/Data/src/app/app.module";
import { ReferentialDataSharedModule } from "projects/ReferentialData/src/app/app.module";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import bootstrap from "bootstrap";
import {
  MatCardModule,
  MatButtonModule,
  MatInputModule
} from "@angular/material";
import { SidebarStateService } from "./services/singelton/sidebar-state.service";
import { LoginComponent } from "./login/login.component";
import { NotAuthorizedComponent } from "./auth/components/not-authorized/not-authorized.component";
import { HTTP_INTERCEPTORS, HttpClientModule } from "@angular/common/http";
import { JwtInterceptor } from "./auth/_helpers/jwt.interceptor";
import { ErrorInterceptor } from "./auth/_helpers/error.interceptor";
import { MarketDataSharedModule } from "projects/MarketData/src/app/app.module";
import { DealsSharedModule } from "projects/Deals/src/app/app.module";
import { SecuritySharedModule } from "projects/Security/src/app/app.module";
import { BasicCRUDComponent } from "./core/ui/components/basic-crud/basic-crud.component";
import { CMDSidebarComponent } from "./core/ui/components/cmd-sidebar/cmd-sidebar.component";
import { HomeComponent as DocumentationHomeComponent } from "./domains/documentation/home/home.component";
import { ChangePasswordComponent } from "./auth/components/change-password/change-password.component";
import { ProfilInfoComponent } from "./auth/components/profil-info/profil-info.component";
import { UserDocumentationComponent } from "./domains/documentation/pages/user-documentation/user-documentation.component";
import { OtherDocumentationComponent } from "./domains/documentation/pages/other-documentation/other-documentation.component";
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';
import { EditorModule } from '@tinymce/tinymce-angular';
import { DocumentationSharedModule } from 'projects/Documentation/src/app/app.module';
import { MathJaxModule } from './modules/math-jax/math-jax.module';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    LoginComponent,
    NotAuthorizedComponent,
    BasicCRUDComponent,
    DocumentationHomeComponent,
    ChangePasswordComponent,
    ProfilInfoComponent,
    UserDocumentationComponent,
    OtherDocumentationComponent,
  ],
  imports: [
    BrowserModule,
    EditorModule,
    AppRoutingModule,
    // Shared Modules
    PricingDataSharedModule,
    QuantitativeResearchSharedModule,
    ReferentialDataSharedModule,
    MarketDataSharedModule,
    DealsSharedModule,
    SecuritySharedModule,
    AppsSharedModule,
    DocumentationSharedModule,
    DataSharedModule,

    BrowserAnimationsModule,
    AngularMaterialModule,
    MatTableExporterModule,
    NgxChartsModule,
    CoreModule,
    MatCarouselModule,
    NgbModule,
    NgxExtendedPdfViewerModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    SidebarStateService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent],
  entryComponents: [
    LoginComponent,
    ChangePasswordComponent,
    ProfilInfoComponent,
    UserDocumentationComponent,
    OtherDocumentationComponent
  ]
})
export class AppModule {}
