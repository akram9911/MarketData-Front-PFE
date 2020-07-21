import { BrowserModule } from '@angular/platform-browser';
import { NgModule, ModuleWithProviders, CUSTOM_ELEMENTS_SCHEMA, } from '@angular/core';
import { HomeComponent } from "./home/home.component";
import { SidebarComponent } from "./sidebar/sidebar.component";

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { CoreModule } from 'src/app/core/core.module';
import { MatCarouselModule } from '@ngmodule/material-carousel';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    HomeComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserModule,
    HttpClientModule,
    CoreModule,
    MatCarouselModule 
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [SidebarStateService],
  bootstrap: [AppComponent],
  entryComponents: [
  ]
})
export class AppModule { }

@NgModule({})
export class DataSharedModule {
  static forRoot(): ModuleWithProviders<AppModule> {
    return {
      ngModule: AppModule,
      providers: []
    };
  }
}
