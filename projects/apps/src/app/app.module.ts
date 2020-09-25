import { BrowserModule } from '@angular/platform-browser';
import { NgModule, ModuleWithProviders, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { DealCheckComponent } from './deal-check/deal-check.component';
import { AngularMaterialModule } from 'src/app/modules/angular-material/angular-material.module';
import { CoreModule } from 'src/app/core/core.module';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './sidebar/sidebar.component';
import { MatTableExporterModule } from 'mat-table-exporter';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import { SolutionsComponent } from './solutions/solutions.component';
import { SolutionsSidebarComponent } from './solutions-sidebar/solutions-sidebar.component';
import { BondPricerComponent } from './bond-pricer/bond-pricer.component';
import { BondPriceEvolutionComponent } from './bond-price-evolution/bond-price-evolution.component';



@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    DealCheckComponent,
    SidebarComponent,
    SolutionsComponent,
    SolutionsSidebarComponent,
    BondPricerComponent,
    BondPriceEvolutionComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CoreModule,
    BrowserAnimationsModule,
    CommonModule,
    MatTableExporterModule,
    FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],

})
export class AppModule { }



@NgModule({})
export class AppsSharedModule {
  static forRoot(): ModuleWithProviders<AppModule> {
    return {
      ngModule: AppModule,
      providers: []
    };
  }
}
