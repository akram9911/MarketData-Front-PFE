import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { UsersComponent } from "./users/users.component";
import { AddinsComponent } from "./addins/addins.component";
import { ClaimsComponent } from "./claims/claims.component";
import { RolesComponent } from "./roles/roles.component";
import { SecurityClaimsComponent } from "./security-claims/security-claims.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { EmailConfirmationComponent } from "./email-confirmation/email-confirmation.component";
import { ProfileComponent } from "./profile/profile.component";
import { ResetPasswordComponent } from "./reset-password/reset-password.component";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { DeploymentEnvironmentComponent } from "./deployment-environment/deployment-environment.component";

const routes: Routes = [
  {
    path: "security/home",
    title:"security/home",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "security", areas: [] },
    children: [
      {
        path: "",
        component: HomeComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "security-sidebar",
    title:"security/home",
    component: SidebarComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "security", areas: [] },
  },
  {
    path: "security/users",
    title:"security/users",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "security", areas: [] },
    children: [
      {
        path: "",
        component: UsersComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "security/envs",
    title:"security/envs",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "security", areas: [] },
    children: [
      {
        path: "",
        component: DeploymentEnvironmentComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "security/addins",
    title:"security/addins",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "security", areas: [] },
    children: [
      {
        path: "",
        component: AddinsComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "security/claims/:category",
    title:"security/claims/category",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "security", areas: [] },
    children: [
      {
        path: "",
        component: ClaimsComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "security/roles",
    title:"security/roles",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "security", areas: [] },
    children: [
      {
        path: "",
        component: RolesComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "security/security-claims",
    title:"security/security-claims",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "security", areas: [] },
    children: [
      {
        path: "",
        component: SecurityClaimsComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
 /* {
    path: "security/confirm-email/:user/:token",
    component: EmailConfirmationComponent,
  },*/
  {
    path: "security/confirm-email/:user",
    component: EmailConfirmationComponent,
  },
  {
    path: "my-profile",
    title:"my-profile",
    canActivate: [AuthGuard],
    data: { project: "security", areas: [] },
    children: [
      {
        path: "",
        component: ProfileComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "security/reset-password",
    component: ResetPasswordComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {})],
  exports: [RouterModule],
})
export class AppRoutingModule {}
