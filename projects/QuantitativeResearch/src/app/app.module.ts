import { BrowserModule } from "@angular/platform-browser";
import {
  NgModule,
  ModuleWithProviders,
  CUSTOM_ELEMENTS_SCHEMA
} from "@angular/core";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { AngularMaterialModule } from "src/app/modules/angular-material/angular-material.module";
import { MatTableExporterModule } from "mat-table-exporter";

import { ReactiveFormsModule, FormsModule } from "@angular/forms";
import { CoreModule } from "src/app/core/core.module";
import { TypeRequestComponent } from "./type-request/type-request.component";

import { AuditComponent as TypeRequestAuditComponent } from "./type-request/dialogs/audit/audit.component";
import { DeleteComponent as TypeRequestDeleteComponent } from "./type-request/dialogs/delete/delete.component";
import { AddComponent as TypeRequestAddComponent } from "./type-request/dialogs/add/add.component";
import { EditComponent as TypeRequestEditComponent } from "./type-request/dialogs/edit/edit.component";
import { DetailsComponent as TypeRequestDetailsComponent } from "./type-request/dialogs/details/details.component";

import { EmergencyLevelComponent } from "./emergency-level/emergency-level.component";
import { AddComponent as EmergencyLevelAddComponent } from "./emergency-level/dialogs/add/add.component";
import { DeleteComponent as EmergencyLevelDeleteComponent } from "./emergency-level/dialogs/delete/delete.component";
import { AuditComponent as EmergencyLevelAuditComponent } from "./emergency-level/dialogs/audit/audit.component";
import { EditComponent as EmergencyLevelEditComponent } from "./emergency-level/dialogs/edit/edit.component";
import { DetailsComponent as EmergencyLevelDetailsComponent } from "./emergency-level/dialogs/details/details.component";

import { UsersComponent } from "./users/users.component";
import { AddComponent as UserAddComponent } from "./users/dialogs/add/add.component";
import { DeleteComponent as UserDeleteComponent } from "./users/dialogs/delete/delete.component";
import { DetailsComponent as UserDetailsComponent } from "./users/dialogs/details/details.component";
import { EditComponent as UserEditComponent } from "./users/dialogs/edit/edit.component";
import { AuditComponent as UserAuditComponent } from "./users/dialogs/audit/audit.component";

import { RequestComponent } from "./request/request.component";
import { AddComponent as RequestAddComponent } from "./request/dialogs/add/add.component";
import { DeleteComponent as RequestDeleteComponent } from "./request/dialogs/delete/delete.component";
import { EditComponent as RequestEditComponent } from "./request/dialogs/edit/edit.component";
import { DetailsComponent as RequestDetailsComponent } from "./request/dialogs/details/details.component";
import { AuditComponent as RequestAuditComponent } from "./request/dialogs/audit/audit.component";
import { HelpComponent } from "./help/help.component";

import { HomeComponent } from './home/home.component';
import { AssigneComponent  as HomeAssigneComponent} from './home/dialogs/assigne/assigne.component';
import { RejectComponent as HomeRejectComponent} from './home/dialogs/reject/reject.component';
import { DetailsComponent  as HomeDetailsComponent} from './home/dialogs/details/details.component';

import { AssigneComponent  as RequestAssigneComponent} from './request/dialogs/assigne/assigne.component';
import { RejectComponent as RequestRejectComponent} from './request/dialogs/reject/reject.component';
import { ReplyComponent  as RequestReplyComponent} from './request/dialogs/reply/reply.component';
import { MatInputModule } from '@angular/material';

import { CategoryComponent } from './category/category.component';
import { AddComponent  as ProjectAddComponent} from './category/dialogs/add/add.component';
import { DeleteComponent as ProjectDeleteComponent} from './category/dialogs/delete/delete.component';
import { EditComponent as ProjectEditComponent} from './category/dialogs/edit/edit.component';

import { ProjectComponent } from './Project/project.component';
import { AddComponent  as ProjectTypeAddComponent} from './Project/dialogs/add/add.component';
import { EditComponent  as ProjectTypeEditComponent} from './Project/dialogs/edit/edit.component';
import { DeleteComponent  as ProjectTypeDeleteComponent} from './Project/dialogs/delete/delete.component';


import { AttachmentComponent } from './attachment/attachments.component';
import { QuantitativeResearchTypeComponent } from './quantitativeResearch-type/qr-type.component';
import { AddComponent as  QuantitativeResearchTypeAddComponent} from './quantitativeResearch-type/dialogs/add/add.component';
import { DeleteComponent as  QuantitativeResearchTypeDeleteComponent} from './quantitativeResearch-type/dialogs/delete/delete.component';
import { EditComponent as  QuantitativeResearchTypeEditComponent} from './quantitativeResearch-type/dialogs/edit/edit.component';

import { RoleComponent } from './role/role.component';
import { AddComponent as RoleAddComponent } from './role/dialogs/add/add.component';
import { DeleteComponent as RoleDeleteComponent } from './role/dialogs/delete/delete.component';
import { EditComponent as RoleEditComponent } from './role/dialogs/edit/edit.component';
import { StatusComponent } from './status/status.component';
import { AddComponent as StatusAddComponent } from './status/dialogs/add/add.component';
import { DeleteComponent as StatusDeleteComponent } from './status/dialogs/delete/delete.component';
import { EditComponent as StatusEditComponent } from './status/dialogs/edit/edit.component';

import { FaqComponent } from './faq/faq.component';
import { AddComponent  as FaqAddComponent} from './faq/dialogs/add/add.component';
import { EditComponent  as FaqEditComponent} from './faq/dialogs/edit/edit.component';
import { DeleteComponent  as FaqDeleteComponent} from './faq/dialogs/delete/delete.component';
import { DetailComponent as FaqDetailComponent} from './faq/dialogs/detail/detail.component';

import { EditorModule } from '@tinymce/tinymce-angular';

import { TicketTypeComponent } from './ticket-type/ticket-type.component';
import { AddComponent  as TicketTypeAddComponent} from './ticket-type/dialogs/add/add.component';
import { EditComponent  as TicketTypeEditComponent} from './ticket-type/dialogs/edit/edit.component';
import { DeleteComponent  as TicketTypeDeleteComponent} from './ticket-type/dialogs/delete/delete.component';
import { OverviewComponent } from './overview/overview.component';
import { LogsComponent } from './logs/logs.component';
import { DetailsComponent } from './logs/dialogs/details/details.component';


@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,


    TypeRequestComponent,
    TypeRequestAuditComponent,
    TypeRequestDeleteComponent,
    TypeRequestAddComponent,
    TypeRequestEditComponent,
    TypeRequestDetailsComponent,

    EmergencyLevelComponent,
    EmergencyLevelAddComponent,
    EmergencyLevelDeleteComponent,
    EmergencyLevelAuditComponent,
    EmergencyLevelEditComponent,
    EmergencyLevelDetailsComponent,
    UsersComponent,
    UserAddComponent,
    UserDeleteComponent,
    UserDetailsComponent,
    UserEditComponent,
    UserAuditComponent,
    RequestComponent,
    RequestAddComponent,
    RequestDeleteComponent,
    RequestEditComponent,
    RequestDetailsComponent,
    RequestAuditComponent,
    HelpComponent,
    HomeComponent,
    HomeAssigneComponent,
    HomeRejectComponent,
    HomeDetailsComponent,
    ProjectAddComponent,
    ProjectDeleteComponent,
    ProjectEditComponent,
    RequestAssigneComponent,
    RequestRejectComponent,
    RequestReplyComponent,
    CategoryComponent,
    QuantitativeResearchTypeComponent,
    QuantitativeResearchTypeAddComponent,
    QuantitativeResearchTypeDeleteComponent,
    QuantitativeResearchTypeEditComponent,
    ProjectComponent,
    ProjectTypeAddComponent,
    ProjectTypeEditComponent,
    ProjectTypeDeleteComponent,
    AttachmentComponent,
    RoleComponent,
    RoleAddComponent,
    RoleDeleteComponent,
    RoleEditComponent,
    StatusComponent,
    StatusAddComponent,
    StatusDeleteComponent,
    StatusEditComponent,
    FaqComponent,
    FaqAddComponent,
    FaqEditComponent,
    FaqDeleteComponent,
    FaqDetailComponent,
    TicketTypeComponent,
    TicketTypeAddComponent,
    TicketTypeEditComponent,
    TicketTypeDeleteComponent,
    OverviewComponent,
    LogsComponent,
    DetailsComponent
  ],
  imports: [
    BrowserModule,
    EditorModule,
    AppRoutingModule,
    CoreModule,
    MatInputModule
  ],
  providers: [],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  entryComponents: [

    TypeRequestAuditComponent,
    TypeRequestDeleteComponent,
    TypeRequestAddComponent,
    TypeRequestEditComponent,
    TypeRequestDetailsComponent,

    EmergencyLevelAddComponent,
    EmergencyLevelDeleteComponent,
    EmergencyLevelAuditComponent,
    EmergencyLevelEditComponent,
    EmergencyLevelDetailsComponent,

    UserAddComponent,
    UserDeleteComponent,
    UserDetailsComponent,
    UserEditComponent,
    UserAuditComponent,

    RequestAddComponent,
    RequestDeleteComponent,
    RequestEditComponent,
    RequestDetailsComponent,
    RequestAuditComponent,
    RequestAssigneComponent,
    RequestRejectComponent,
    RequestReplyComponent,

    ProjectAddComponent,
    ProjectDeleteComponent,
    ProjectEditComponent,

    QuantitativeResearchTypeAddComponent,
    QuantitativeResearchTypeDeleteComponent,
    QuantitativeResearchTypeEditComponent,

    ProjectTypeAddComponent,
    ProjectTypeEditComponent,
    ProjectTypeDeleteComponent,

    RoleAddComponent,
    RoleDeleteComponent,
    RoleEditComponent,

    StatusAddComponent,
    StatusDeleteComponent,
    StatusEditComponent,

    FaqAddComponent,
    FaqEditComponent,
    FaqDeleteComponent,
    FaqDetailComponent,

    TicketTypeAddComponent,
    TicketTypeEditComponent,
    TicketTypeDeleteComponent,

    HomeAssigneComponent,
    HomeRejectComponent,
    HomeDetailsComponent
  ]
})
export class AppModule {}

@NgModule({})
export class QuantitativeResearchSharedModule {
  static forRoot(): ModuleWithProviders<AppModule> {
    return {
      ngModule: AppModule,
      providers: []
    };
  }
}
