import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { DocumentationTagsComponent } from "./documentation-tags/documentation-tags.component";
import { ClientDocumentationComponent } from "./client-documentation/client-documentation.component";
import { DocumentationCategoriesComponent } from "./documentation-categories/documentation-categories.component";
import { DocumentationVersionComponent } from "./documentation-version/documentation-version.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { PlatformDocsGuard } from "src/app/auth/_helpers/platform-docs.guard";
import { ClaimGuard } from "src/app/auth/_helpers/claim.guard";
import { AddComponent} from './client-documentation/dialogs/add/add.component';
import { EditComponent} from './client-documentation/dialogs/edit/edit.component';
import { DetailsComponent} from './client-documentation/dialogs/details/details.component';
import { CONSTS } from "src/environments/environment.consts";

const routes: Routes = [
  {
    path: "documentation",
    component: HomeComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "documentation-sidebar",
    component: SidebarComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PLATFORMDOCS_PROJECT_NAME, areas: [] },
  },
  {
    path: "documentation/docs",
    component: ClientDocumentationComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PLATFORMDOCS_PROJECT_NAME, areas: [] },
  },
  {
    path: "documentation",
    component: HomeComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "documentation/categories",
    component: DocumentationCategoriesComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PLATFORMDOCS_PROJECT_NAME, areas: [] },
  },
  {
    path: "documentation/tags",
    component: DocumentationTagsComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PLATFORMDOCS_PROJECT_NAME, areas: [] },
  },
  {
    path: "documentation/version",
    component: DocumentationVersionComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PLATFORMDOCS_PROJECT_NAME, areas: [] },
  },
  {
    path: "documentation/addDocument",
    component: AddComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "documentation/editDocument/:id",
    component: EditComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "documentation/detailsDocument/:id",
    component: DetailsComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "documentation/addDocument",
    component: AddComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "documentation/editDocument/:id",
    component: EditComponent,
    canActivate: [AuthGuard]
  },
  {
    path: "documentation/detailsDocument/:id",
    component: DetailsComponent,
    canActivate: [AuthGuard]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
