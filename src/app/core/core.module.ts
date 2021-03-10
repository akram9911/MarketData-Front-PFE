import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { CommonModule } from "@angular/common";
import { EnumToArrayPipe, ENumAsStringPipe } from "./common/pipes";
import { CDGCDatatableComponent } from "./ui/components/cdgc-datatable/cdgc-datatable.component";
import { MatTableExporterModule } from "mat-table-exporter";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgxChartsModule } from "@swimlane/ngx-charts";
import { BrowserModule } from "@angular/platform-browser";
import { HttpClientModule } from "@angular/common/http";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { CMDSidebarComponent } from "./ui/components/cmd-sidebar/cmd-sidebar.component";

import { RouterModule } from "@angular/router";
import { CmdFaqComponent } from "../core/ui/components/cmd-faq/cmd-faq.component";
import { DragDropDirective } from "./directives/drag-drop.directive";
import { NotFoundComponent } from "./ui/components/not-found/not-found.component";
import { AngularMaterialModule } from "../modules/angular-material/angular-material.module";
import { PdfDialogComponent } from "./ui/components/pdf-dialog/pdf-dialog.component";
import { NgxExtendedPdfViewerModule } from "ngx-extended-pdf-viewer";
import { SidebarStateService } from "./services/singelton/sidebar-state.service";
import { TerminateComponent } from "../core/ui/components/terminate/terminate.component";
import { ErrorDialogComponent } from "./errors/error-dialog/error-dialog.component";
import { MAT_SNACK_BAR_DATA } from "@angular/material";
import { MinifyPipe } from './pipes/minify.pipe';
import { LineChartComponent } from './ui/components/charts/line-chart/line-chart.component';
import { ExportDialogComponent } from '../core/ui/components/export-dialog/export-dialog.component';
import { DndDirective } from "projects/Documentation/src/app/client-documentation/directives/dnd.directive";
import { ProgressComponent } from "projects/Documentation/src/app/client-documentation/components/progress/progress.component";
import { DeleteComponent } from '../core/ui/components/crud/delete/delete.component';
import { LabelConfigComponent } from '../core/ui/components/label-config/label-config.component';
import { AddComponent } from '../core/ui/components/label-config/dialogs/add/add.component';
import { BaseModelComponent } from '../core/ui/components/label-config/dialogs/model/model.component';
import { EditComponent } from './ui/components/label-config/dialogs/edit/edit.component';
import { TechnicalErrorComponent } from './errors/pages/technical-error/technical-error.component';
import { AuditComponent } from './ui/components/crud/audit/audit.component';




/**
 * This Module Contains all the major shared components and services between the main projects, it serves as a Shared Module.
 * It exports the major UI Modules: Angular Material and Ngx
 */
@NgModule({
  declarations: [
    EnumToArrayPipe,
    ENumAsStringPipe,
    CDGCDatatableComponent,
    CMDSidebarComponent,
    CmdFaqComponent,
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
    AuditComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    CommonModule,
    AngularMaterialModule,
    MatTableExporterModule,
    FormsModule,
    ReactiveFormsModule,
    NgxChartsModule,
    NgbModule,
    RouterModule,
    NgxExtendedPdfViewerModule,
  ],
  exports: [
    EnumToArrayPipe,
    ENumAsStringPipe,
    CDGCDatatableComponent,
    FormsModule,
    ReactiveFormsModule,
    NgxChartsModule,
    MatTableExporterModule,
    AngularMaterialModule,
    CommonModule,
    NgbModule,
    CMDSidebarComponent,
    CmdFaqComponent,
    MinifyPipe,
    DndDirective,
    ProgressComponent
  ],
  providers: [
    SidebarStateService,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  entryComponents: [PdfDialogComponent, ErrorDialogComponent],
})
export class CoreModule {}
