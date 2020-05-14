import { BrowserModule } from '@angular/platform-browser';
import { NgModule, ModuleWithProviders, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { CoreModule } from 'src/app/core/core.module';
import { SidebarStateService } from 'src/app/services/singelton/sidebar-state.service';
import { SidebarComponent } from './sidebar/sidebar.component';
import { ClientDocumentationComponent } from './client-documentation/client-documentation.component';
import { AddComponent } from './client-documentation/dialogs/add/add.component';
import { DocumentationCategoriesComponent } from './documentation-categories/documentation-categories.component';
import { DocumentationTagsComponent } from './documentation-tags/documentation-tags.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    SidebarComponent,
    ClientDocumentationComponent,
    AddComponent,
    DocumentationCategoriesComponent,
    DocumentationTagsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CoreModule
  ],
  schemas : [CUSTOM_ELEMENTS_SCHEMA],
  providers: [SidebarStateService],
  bootstrap: [AppComponent]
})
export class AppModule { }




@NgModule({})
export class DocumentationSharedModule {
  static forRoot(): ModuleWithProviders {
    return {
      ngModule: AppModule,
      providers: []
    };
  }
}
