import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { UsersComponent } from './users/users.component';
import { AddinsComponent } from './addins/addins.component';
import { ClaimsComponent } from './claims/claims.component';
import { RolesComponent } from './roles/roles.component';
import { SecurityClaimsComponent } from './security-claims/security-claims.component';
import { AuthGuard } from 'src/app/auth/_helpers/auth.guard';
import { EmailConfirmationComponent } from './email-confirmation/email-confirmation.component';
import { ProfileComponent } from './profile/profile.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';


const routes: Routes = [
  {
    path : "security/home",
    component : HomeComponent
  },
  {
    path : "security-sidebar",
    component : SidebarComponent,
    canActivate : [AuthGuard]
  },
  {
    path : "security/users",
    component : UsersComponent,
    canActivate : [AuthGuard]
  },
  {
    path : "security/addins",
    component : AddinsComponent,
    canActivate : [AuthGuard]
  },
  {
    path : "security/claims/:category",
    component : ClaimsComponent,
    canActivate : [AuthGuard]
  },
  {
    path : "security/roles",
    component : RolesComponent,
    canActivate : [AuthGuard]
  },
  {
    path : "security/security-claims",
    component : SecurityClaimsComponent,
    canActivate : [AuthGuard]
  },
  {
    path : "security/confirm-email/:user/:token",
    component : EmailConfirmationComponent,
  },
  {
    path : "my-profile",
    component : ProfileComponent,
    canActivate : [AuthGuard]
  },
  {
    path : "security/reset-password",
    component : ResetPasswordComponent,
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
