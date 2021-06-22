import { BrowserModule } from "@angular/platform-browser";
import {
  NgModule,
  ModuleWithProviders,
  CUSTOM_ELEMENTS_SCHEMA,
} from "@angular/core";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { HttpClientModule } from "@angular/common/http";
import { CoreModule } from "src/app/core/core.module";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { HomeComponent } from "./home/home.component";
import { UsersComponent } from "./users/users.component";
import { AddinsComponent } from "./addins/addins.component";
import { AddinsComponent as AddinsDialogComponent } from "./users/dialogs/addins/addins.component";
import { AddComponent } from "./users/dialogs/add/add.component";
import { ClaimsComponent } from "./claims/claims.component";
import { DeleteComponent as ClaimDeleteComponent } from "./claims/dialogs/delete/delete.component";
import { EditComponent as ClaimEditComponent } from "./claims/dialogs/edit/edit.component";
import { AuditComponent as ClaimAuditComponent } from "./claims/dialogs/audit/audit.component";
import { AddComponent as ClaimAddComponent } from "./claims/dialogs/add/add.component";
import { RolesComponent } from "./roles/roles.component";
import { EditComponent as RoleEditComponent } from "./roles/dialogs/edit/edit.component";
import { DeleteComponent as RoleDeleteComponent } from "./roles/dialogs/delete/delete.component";
import { AuditComponent as RoleAuditComponent } from "./roles/dialogs/audit/audit.component";
import { AddComponent as RoleAddComponent } from "./roles/dialogs/add/add.component";
import { SecurityClaimsComponent } from "./security-claims/security-claims.component";
import { AddComponent as SCAddComponent } from "./security-claims/dialogs/add/add.component";
import { EditComponent as SCEditComponent } from "./security-claims/dialogs/edit/edit.component";
import { DeleteComponent as SCDeleteComponent } from "./security-claims/dialogs/delete/delete.component";
import { SecurityClaimService } from "./security-claims/services/security-claim.service";
import { ClaimsManagementComponent } from "./users/dialogs/claims-management/claims-management.component";
import { AddComponent as AddinAddComponent } from "./addins/dialogs/add/add.component";
import { EditComponent as AddinEditComponent } from "./addins/dialogs/edit/edit.component";
import { DeleteComponent as AddinDeleteComponent } from "./addins/dialogs/delete/delete.component";
import { DataComponent } from "./security-claims/dialogs/data/data.component";
import { DeleteComponent as UserDeleteComponent } from "./users/dialogs/delete/delete.component";
import { EditComponent as UserEditComponent } from "./users/dialogs/edit/edit.component";
import { EmailConfirmationComponent } from "./email-confirmation/email-confirmation.component";
import { ProfileComponent } from "./profile/profile.component";
import { ResetPasswordComponent } from "./reset-password/reset-password.component";
import { DeploymentEnvironmentComponent } from "./deployment-environment/deployment-environment.component";
import { AddComponent as EnvAdd } from "./deployment-environment/dialogs/add/add.component";
import { EditComponent } from "./deployment-environment/dialogs/edit/edit.component";
import { DetailsComponent } from "./deployment-environment/dialogs/details/details.component";
import { RoleConfigComponent } from "./claims/dialogs/role-config/role-config.component";
import { EntitiesComponent } from "./claims/dialogs/role-config/overlays/entities/entities.component";
import { PropertiesComponent } from "./claims/dialogs/role-config/overlays/properties/properties.component";
import { RoleConfigurationComponent } from './users/dialogs/role-configuration/role-configuration.component';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    HomeComponent,
    UsersComponent,
    AddinsComponent,
    AddinsDialogComponent,
    AddComponent,
    ClaimsComponent,
    ClaimDeleteComponent,
    ClaimEditComponent,
    ClaimAuditComponent,
    ClaimAddComponent,
    RolesComponent,
    RoleEditComponent,
    RoleDeleteComponent,
    RoleAuditComponent,
    RoleAddComponent,
    SecurityClaimsComponent,
    SCAddComponent,
    SCEditComponent,
    SCDeleteComponent,
    ClaimsManagementComponent,
    AddinAddComponent,
    AddinEditComponent,
    AddinDeleteComponent,
    DataComponent,
    UserDeleteComponent,
    UserEditComponent,
    EmailConfirmationComponent,
    ProfileComponent,
    ResetPasswordComponent,
    DeploymentEnvironmentComponent,
    EnvAdd,
    EditComponent,
    DetailsComponent,
    RoleConfigComponent,
    EntitiesComponent,
    PropertiesComponent,
    RoleConfigurationComponent,
  ],
  imports: [BrowserModule, HttpClientModule, AppRoutingModule, CoreModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}

@NgModule({})
export class SecuritySharedModule {
  static forRoot(): ModuleWithProviders<AppModule> {
    return {
      ngModule: AppModule,
      providers: [],
    };
  }
}
