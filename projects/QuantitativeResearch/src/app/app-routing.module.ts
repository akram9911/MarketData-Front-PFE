import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { TypeRequestComponent } from "./type-request/type-request.component";
import { EmergencyLevelComponent } from "./emergency-level/emergency-level.component";
import { UsersComponent } from "./users/users.component";
import { RequestComponent } from "./request/request.component";
import { CategoryComponent } from "./category/category.component";
import { ProjectComponent } from "./project/project.component";
import { HelpComponent } from "./help/help.component";
import { HomeComponent } from "./home/home.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { QRGuard } from "src/app/auth/_helpers/qr.guard";
import { AttachmentComponent } from './attachment/attachments.component';
import { QuantitativeResearchTypeComponent } from './quantitativeResearch-type/qr-type.component';
import { RolesComponent } from 'projects/Security/src/app/roles/roles.component';
import { RoleComponent } from './role/role.component';
import { StatusComponent } from './status/status.component';
import { FaqComponent } from './faq/faq.component';
import { TicketTypeComponent } from './ticket-type/ticket-type.component';
import { OverviewComponent } from './overview/overview.component';

const routes: Routes = [
  {
    path: "support/request/:type",
    component: RequestComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/project",
    component: CategoryComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/type-request",
    component: TypeRequestComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/emergency-level",
    component: EmergencyLevelComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/users",
    component: UsersComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/QRType",
    component: QuantitativeResearchTypeComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/help",
    component: HelpComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/home",
    component: HomeComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/projectsDetails",
    component: ProjectComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/roles",
    component: RoleComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/TicketType",
    component: TicketTypeComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/status",
    component: StatusComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/Attachments",
    component: AttachmentComponent,
    canActivate: [AuthGuard, QRGuard]
  },

  {
    path: "support/faqs",
    component: FaqComponent,
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support",
    redirectTo: "support/overview",
    canActivate: [AuthGuard, QRGuard]
  },
  {
    path: "support/overview",
    component : OverviewComponent,
    canActivate: [AuthGuard, QRGuard]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
