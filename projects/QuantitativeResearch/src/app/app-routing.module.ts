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
import { AttachmentComponent } from "./attachment/attachments.component";
import { QuantitativeResearchTypeComponent } from "./quantitativeResearch-type/qr-type.component";
import { RolesComponent } from "projects/Security/src/app/roles/roles.component";
import { RoleComponent } from "./role/role.component";
import { StatusComponent } from "./status/status.component";
import { FaqComponent } from "./faq/faq.component";
import { TicketTypeComponent } from "./ticket-type/ticket-type.component";
import { OverviewComponent } from "./overview/overview.component";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";

const routes: Routes = [
  {
    path: "support/request/:type",
    component: RequestComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/project",
    component: CategoryComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/type-request",
    component: TypeRequestComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/emergency-level",
    component: EmergencyLevelComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/users",
    component: UsersComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/QRType",
    component: QuantitativeResearchTypeComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/help",
    component: HelpComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/home",
    component: HomeComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/projectsDetails",
    component: ProjectComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/roles",
    component: RoleComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/TicketType",
    component: TicketTypeComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/status",
    component: StatusComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/Attachments",
    component: AttachmentComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },

  {
    path: "support/faqs",
    component: FaqComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support",
    redirectTo: "support/overview",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/overview",
    component: OverviewComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
