import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { HomeComponent } from "./home/home.component";
import { SidebarComponent } from './sidebar/sidebar.component';
import { DocumentationTagsComponent } from './documentation-tags/documentation-tags.component';
import { ClientDocumentationComponent } from './client-documentation/client-documentation.component';
import { DocumentationCategoriesComponent } from './documentation-categories/documentation-categories.component';

const routes: Routes = [
  {
    path: "documentation",
    component: HomeComponent,
  },
  {
    path: "documentation-sidebar",
    component: SidebarComponent,
  },
  {
    path: "documentation/docs",
    component: ClientDocumentationComponent,
  },
  {
    path: "documentation/categories",
    component: DocumentationCategoriesComponent,
  },
  {
    path: "documentation/tags",
    component: DocumentationTagsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
