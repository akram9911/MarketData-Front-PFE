import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { BrowserModule } from "@angular/platform-browser";
import { RouterModule } from "@angular/router";
import { LoginComponent } from "./components/login/login.component";
import { ChangePasswordComponent } from "./components/change-password/change-password.component";
import { NotAuthorizedComponent } from "./components/not-authorized/not-authorized.component";
import { ProfilInfoComponent } from "./components/profil-info/profil-info.component";
import { CoreModule } from "../core/core.module";
import { CookieModule } from "ngx-cookie";

@NgModule({
  declarations: [
    LoginComponent,
    ChangePasswordComponent,
    NotAuthorizedComponent,
    ProfilInfoComponent,
  ],
  imports: [
    CommonModule,
    BrowserModule,
    RouterModule,
    CoreModule,
    CookieModule.forRoot(),
  ],
  exports: [
    LoginComponent,
    ChangePasswordComponent,
    NotAuthorizedComponent,
    ProfilInfoComponent,
  ],
  entryComponents: [
    LoginComponent,
    ChangePasswordComponent,
    ProfilInfoComponent,
  ],
})
export class AuthModule {}
