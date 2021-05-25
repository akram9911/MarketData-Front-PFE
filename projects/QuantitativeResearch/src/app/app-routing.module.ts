import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { TypeRequestComponent } from "./type-request/type-request.component";
import { EmergencyLevelComponent } from "./emergency-level/emergency-level.component";
import { UsersComponent } from "./users/users.component";
import { RequestComponent } from "./request/request.component";
import { CategoryComponent } from "./category/category.component";
import { ProjectComponent } from "./Project/project.component";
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
import { SidebarComponent } from "./sidebar/sidebar.component";
import { LogsComponent } from "./logs/logs.component";

const routes: Routes = [
  {
    path: "support/request/:type",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : RequestComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/project",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : CategoryComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/type-request",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : TypeRequestComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/emergency-level",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : EmergencyLevelComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/users",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : UsersComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/QRType",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : QuantitativeResearchTypeComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/help",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : HelpComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/home",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : HomeComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/projectsDetails",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : ProjectComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/roles",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : RoleComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/TicketType",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : TicketTypeComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/status",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : StatusComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/Attachments",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : AttachmentComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/faqs",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : FaqComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support/logs",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : LogsComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
  {
    path: "support",
    redirectTo: "support/overview",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
  },
  {
    path: "support/overview",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "quantitativeresearch", areas: [] },
    children : [
      {
        path : '',
        component : OverviewComponent
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
