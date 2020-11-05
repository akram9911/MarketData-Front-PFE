import { BrowserModule } from "@angular/platform-browser";
import {
  NgModule,
  ModuleWithProviders,
  CUSTOM_ELEMENTS_SCHEMA,
} from "@angular/core";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { HomeComponent } from "./home/home.component";
import { CoreModule } from "src/app/core/core.module";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { SidebarComponent } from "./sidebar/sidebar.component";
import { ClientDocumentationComponent } from "./client-documentation/client-documentation.component";
import { AddComponent as ClientDocAddComponent } from "./client-documentation/dialogs/add/add.component";
import { DocumentationCategoriesComponent } from "./documentation-categories/documentation-categories.component";
import { DocumentationTagsComponent } from "./documentation-tags/documentation-tags.component";
import { EditorModule } from "@tinymce/tinymce-angular";
import { AddComponent as CategoryAddComponent } from "./documentation-categories/dialogs/add/add.component";
import { EditComponent as CategoryEditComponent } from "./documentation-categories/dialogs/edit/edit.component";
import { DeleteComponent as CategoryDeleteComponent } from "./documentation-categories/dialogs/delete/delete.component";
import { AuditComponent as CategoryAuditComponent } from "./documentation-categories/dialogs/audit/audit.component";
import { AddComponent as TagAddComponent } from "./documentation-tags/dialogs/add/add.component";
import { EditComponent as TagEditComponent } from "./documentation-tags/dialogs/edit/edit.component";
import { DeleteComponent as TagDeleteComponent } from "./documentation-tags/dialogs/delete/delete.component";
import { AuditComponent as TagAuditComponent } from "./documentation-tags/dialogs/audit/audit.component";
import { DetailsComponent } from "./client-documentation/dialogs/details/details.component";
import { MathJaxModule } from "src/app/modules/math-jax/math-jax.module";
import { DocumentationSummaryComponent } from './client-documentation/components/documentation-summary/documentation-summary.component';
import { EditComponent as DocumentEditComponent } from './client-documentation/dialogs/edit/edit.component';
import { DeleteComponent as DocumentDeleteComponent } from './client-documentation/dialogs/delete/delete.component';
import { DndDirective } from './client-documentation/directives/dnd.directive';
import { ProgressComponent } from './client-documentation/components/progress/progress.component';
import { AddComponent as VersionAddComponent } from "./documentation-version/dialogs/add/add.component";
import { EditComponent as VersionEditComponent } from "./documentation-version/dialogs/edit/edit.component";
import { DeleteComponent as VersionDeleteComponent } from "./documentation-version/dialogs/delete/delete.component";
import { AuditComponent as VersionAuditComponent } from "./documentation-version/dialogs/audit/audit.component";
import { DocumentationVersionComponent } from './documentation-version/documentation-version.component';
import { AuditComponent as DocumentAuditComponenet} from './client-documentation/dialogs/audit/audit.component';
import { DeleteAttachmentComponent } from './client-documentation/dialogs/delete-attachment/delete-attachment.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    SidebarComponent,
    ClientDocumentationComponent,
    ClientDocAddComponent,
    DocumentationCategoriesComponent,
    DocumentationVersionComponent,
    DocumentationTagsComponent,
    CategoryAddComponent,
    CategoryEditComponent,
    CategoryDeleteComponent,
    CategoryAuditComponent,
    VersionAddComponent,
    VersionEditComponent,
    VersionDeleteComponent,
    VersionAuditComponent,
    TagAddComponent,
    TagEditComponent,
    TagDeleteComponent,
    TagAuditComponent,
    DetailsComponent,
    DocumentationSummaryComponent,
    DocumentEditComponent,
    DocumentDeleteComponent,
    DndDirective,
    ProgressComponent,
    DocumentAuditComponenet,
    DeleteAttachmentComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CoreModule,
    EditorModule,
    MathJaxModule.forRoot(),
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [SidebarStateService],
  bootstrap: [AppComponent],
  entryComponents: [
    ClientDocAddComponent,
    DetailsComponent,
    CategoryAddComponent,
    CategoryEditComponent,
    CategoryDeleteComponent,
    CategoryAuditComponent,
    VersionAddComponent,
    VersionEditComponent,
    VersionDeleteComponent,
    VersionAuditComponent,
    TagAddComponent,
    TagEditComponent,
    TagDeleteComponent,
    TagAuditComponent,
    DocumentEditComponent,
    DocumentDeleteComponent,
    DocumentAuditComponenet
  ],
})
export class AppModule {}

@NgModule({})
export class DocumentationSharedModule {
  static forRoot(): ModuleWithProviders<AppModule> {
    return {
      ngModule: AppModule,
      providers: [],
    };
  }
}
