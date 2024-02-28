import {
  NgModule,
  CUSTOM_ELEMENTS_SCHEMA,
  APP_INITIALIZER,
  ErrorHandler,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { EnumToArrayPipe, ENumAsStringPipe } from "./common/pipes";
import { PswCRUDComponent } from "./ui/components/cdgc-datatable/psw-crud.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { BrowserModule } from "@angular/platform-browser";
import { HttpClientModule } from "@angular/common/http";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { PswSidebarComponent } from "./ui/components/psw-sidebar/psw-sidebar.component";

import { RouterModule } from "@angular/router";
import { PswFaqComponent } from "./ui/components/psw-faq/psw-faq.component";
import { DragDropDirective } from "./directives/drag-drop.directive";
import { AngularMaterialModule } from "../modules/angular-material/angular-material.module";
import { PdfDialogComponent } from "./ui/components/psw-pdf-dialog/psw-pdf-dialog.component";
import { NgxExtendedPdfViewerModule } from "ngx-extended-pdf-viewer";
import { SidebarStateService } from "./services/singelton/sidebar-state.service";
import { TerminateComponent } from "../core/ui/components/terminate/terminate.component";
import { ErrorDialogComponent } from "./errors/error-dialog/error-dialog.component";
import { MinifyPipe } from "./pipes/minify.pipe";
import { LineChartComponent } from "./ui/components/charts/line-chart/line-chart.component";
import { ExportDialogComponent } from "../core/ui/components/export-dialog/export-dialog.component";
import { DndDirective } from "projects/Documentation/src/app/client-documentation/directives/dnd.directive";
import { ProgressComponent } from "projects/Documentation/src/app/client-documentation/components/progress/progress.component";
import { DeleteComponent } from "../core/ui/components/crud/delete/delete.component";
import { LabelConfigComponent } from "../core/ui/components/label-config/label-config.component";
import { AddComponent } from "../core/ui/components/label-config/dialogs/add/add.component";
import { BaseModelComponent } from "../core/ui/components/label-config/dialogs/model/model.component";
import { EditComponent } from "./ui/components/label-config/dialogs/edit/edit.component";
import { TechnicalErrorComponent } from "./errors/pages/technical-error/technical-error.component";
import { AuditComponent } from "./ui/components/crud/audit/audit.component";
import { ApexModule } from "../modules/apex/apex.module";
import { NotFoundComponent } from "./errors/pages/not-found/not-found.component";
import { PswUploadComponent } from "../core/ui/components/psw-upload/psw-upload.component";
import { DisableControlDirective } from "./directives/disable-control.directive";
import { ConfirmationDialogComponent } from "./ui/components/confirmation-dialog/confirmation-dialog.component";
import { PswAutocompleteComponent } from "./ui/components/psw-autocomplete/psw-autocomplete.component";
import { IsinAutocompleteComponent } from "./ui/components/isin-autocomplete/isin-autocomplete.component";
import { StorageEncryptionService } from "./services/singelton/storage-encryption.service";
import { GlobalErrorHandler } from "./errors/error-handler/global-error-handler";
import { ModuleLoadErrorComponent } from './errors/components/module-load-error/module-load-error.component';

/**
 * This Module Contains all the major shared components and services between the main projects, it serves as a Shared Module.
 * It exports the major UI Modules: Angular Material and Ngx
 */
@NgModule({
  declarations: [
    EnumToArrayPipe,
    ENumAsStringPipe,
    PswCRUDComponent,
    PswSidebarComponent,
    PswFaqComponent,
    DragDropDirective,
    NotFoundComponent,
    PdfDialogComponent,
    TerminateComponent,
    ErrorDialogComponent,
    MinifyPipe,
    LineChartComponent,
    ExportDialogComponent,
    DndDirective,
    ProgressComponent,
    DeleteComponent,
    LabelConfigComponent,
    AddComponent,
    BaseModelComponent,
    EditComponent,
    TechnicalErrorComponent,
    AuditComponent,
    PswUploadComponent,
    DisableControlDirective,
    ConfirmationDialogComponent,
    PswAutocompleteComponent,
    IsinAutocompleteComponent,
    ModuleLoadErrorComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    CommonModule,
    AngularMaterialModule,
    FormsModule.withConfig({callSetDisabledState:'whenDisabledForLegacyCode'}),
    ReactiveFormsModule.withConfig({callSetDisabledState:'whenDisabledForLegacyCode'}),
    NgbModule,
    RouterModule,
    NgxExtendedPdfViewerModule,
    ApexModule,
  ],
  exports: [
    // Pipes
    EnumToArrayPipe,
    ENumAsStringPipe,
    MinifyPipe,

    // Components
    PswCRUDComponent,
    PswSidebarComponent,
    PswFaqComponent,
    ProgressComponent,
    AuditComponent,
    PswUploadComponent,

    // Modules
    FormsModule,
    ReactiveFormsModule,
    AngularMaterialModule,
    CommonModule,
    NgbModule,
    ApexModule,

    // Directives
    DndDirective,
    DisableControlDirective,

    PswAutocompleteComponent,
    IsinAutocompleteComponent,
  ],
  providers: [
    SidebarStateService,
    { provide: ErrorHandler, useClass: GlobalErrorHandler },
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class CoreModule {}
