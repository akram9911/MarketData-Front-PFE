import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { SidebarComponent } from './sidebar/sidebar.component';
import { DocumentationTagsComponent } from './documentation-tags/documentation-tags.component';
import { ClientDocumentationComponent } from './client-documentation/client-documentation.component';
import { DocumentationCategoriesComponent } from './documentation-categories/documentation-categories.component';
import { DocumentationVersionComponent } from './documentation-version/documentation-version.component';
import { AuthGuard } from 'src/app/auth/_helpers/auth.guard';
import { PlatformDocsGuard } from "src/app/auth/_helpers/platform-docs.guard";

const routes: Routes = [
  {
    path: "documentation",
    component: HomeComponent,
    canActivate: [AuthGuard,PlatformDocsGuard]
  },
  {
    path: "documentation-sidebar",
    component: SidebarComponent,
    canActivate: [AuthGuard,PlatformDocsGuard]
  },
  {
    path: "documentation/docs",
    component: ClientDocumentationComponent,
    canActivate: [AuthGuard,PlatformDocsGuard]
  },
  {
    path: "documentation/categories",
    component: DocumentationCategoriesComponent,
    canActivate: [AuthGuard,PlatformDocsGuard]
  },
  {
    path: "documentation/tags",
    component: DocumentationTagsComponent,
    canActivate: [AuthGuard,PlatformDocsGuard]
  },
  {
    path: "documentation/version",
    component: DocumentationVersionComponent,
    canActivate: [AuthGuard,PlatformDocsGuard]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
