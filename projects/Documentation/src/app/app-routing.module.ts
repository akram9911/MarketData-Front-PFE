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
    data: { project: "platformdocs", areas: [] },
  },
  {
    path: "documentation/docs",
    component: ClientDocumentationComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "platformdocs", areas: [] },
  },
  {
    path: "documentation/categories",
    component: DocumentationCategoriesComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "platformdocs", areas: [] },
  },
  {
    path: "documentation/tags",
    component: DocumentationTagsComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "platformdocs", areas: [] },
  },
  {
    path: "documentation/version",
    component: DocumentationVersionComponent,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "platformdocs", areas: [] },
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
