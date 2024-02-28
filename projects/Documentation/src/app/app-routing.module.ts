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
import { AddComponent } from "./client-documentation/dialogs/add/add.component";
import { EditComponent } from "./client-documentation/dialogs/edit/edit.component";
import { DetailsComponent } from "./client-documentation/dialogs/details/details.component";
import { CONSTS } from "src/environments/environment.consts";

const routes: Routes = [
  {
    path: "documentation",
    title:"documentation",
    canActivate: [AuthGuard],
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
    path: "documentation-sidebar",
    component: SidebarComponent,
    title:"documentation-sidebar",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PLATFORMDOCS_PROJECT_NAME, areas: [] },
  },
  {
    path: "documentation/docs",
    title: "documentation/docs",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PLATFORMDOCS_PROJECT_NAME, areas: [] },
    children: [
      {
        path: "",
        component: ClientDocumentationComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "documentation/categories",
    title:"documentation/categories",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PLATFORMDOCS_PROJECT_NAME, areas: [] },
    children: [
      {
        path: "",
        component: DocumentationCategoriesComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "documentation/tags",
    title:"documentation/tags",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PLATFORMDOCS_PROJECT_NAME, areas: [] },
    children: [
      {
        path: "",
        component: DocumentationTagsComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "documentation/version",
    title:"documentation/version",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PLATFORMDOCS_PROJECT_NAME, areas: [] },
    children: [
      {
        path: "",
        component: DocumentationVersionComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "documentation/addDocument",
    title:"documentation/addDocument",
    canActivate: [AuthGuard],
    children: [
      {
        path: "",
        component: AddComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
  {
    path: "documentation/editDocument/:id",
    children: [
      {
        path: "",
        component: EditComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
    canActivate: [AuthGuard],
    title:"documentation/editDocument/id",
  },
  {
    path: "documentation/detailsDocument/:id",
    title:"documentation/detailsDocument",
    canActivate: [AuthGuard],
    children: [
      {
        path: "",
        component: DetailsComponent,
      },
      {
        path: "",
        component: SidebarComponent,
        outlet: "sidebar",
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {})],
  exports: [RouterModule],
})
export class AppRoutingModule {}
