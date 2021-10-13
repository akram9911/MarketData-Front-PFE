<h1 align="center">Platform.PSW</h1>

[![Build Status](https://dev.azure.com/platformwize/Platform.PSW/_apis/build/status/PSW.Angular-CI?branchName=dev.doulfakar)](https://dev.azure.com/platformwize/Platform.PSW/_build/latest?definitionId=7&branchName=dev.doulfakar)
[![Build Status](https://dev.azure.com/platformwize/Platform.PSW/_apis/build/status/PSW.Angular-CI?branchName=dev.doulfakar)](https://dev.azure.com/platformwize/Platform.PSW/_build/latest?definitionId=7&branchName=dev.doulfakar)
[![Badge Image](https://vsrm.dev.azure.com/platformwize/_apis/public/Release/badge/2970d1a1-de14-4320-ad89-43610d9292b9/1/1)](https://vsrm.dev.azure.com/platformwize/_apis/public/Release/badge/2970d1a1-de14-4320-ad89-43610d9292b9/1/1)
<p align="center">
    <img src="https://www.cdgcapital.ma/sites/default/files/logo.png" alt="angular-logo" width="580px" height="120px"/>
  <br>
  <i>Platform Single Webapp is an enterprise-grade front-end project, built under a clean architecture 
    <br> that helps to scale and maintain a fast workflow.</i>
  <br>
</p>

# 📐 Architecture
<p>
Platform.PSW is an Angular Workspace with multiple projects, each project reflects a business block in the CMD Stack with the exception of other technical-focused projects such as security (Backoffice & auth related services /components). 

The current implementations are : 

- Referential Data
- Market Data
- Pricing 
- Deals
- Analytics (Pricers)
- PnL Analysis
- Support (Previously Quantitative Research)
- PlatformDocs
</p>

# 🔨 PSW Features 

- Lazy loading 
- Self-contained components
- Unit tests with Jest instead of Karma & Jasmine.
- e2e tests with Cypress instead of Protractor.
- Dynamic titles and content meta tags.
- Generic CRUD Component implementation.
- Generic rest service with dyamic api url resolvers.
- Generic CRUD Dialogs
- Dynamic environment loading (instead of defining the urls in the env files)
- `ApexCharts` implementation 
- Math formulas support with `MathJax`


# 🦾 Get started

### Clone the repo 

```
git clone https://platformwize@dev.azure.com/platformwize/Platform.PSW/_git/Platform.PSW
cd Platform.PSW
```

### Install npm packages 

```
npm install
```

<b>npm Scripts</b>

- `npm start` : runs the TypeScript compiler, asset copier, and a server at the same time, all three in "watch mode".
- `npm run build` : runs the TypeScript compiler and asset copier once.,
- `npm test` : builds the application and runs Intern tests (both unit and functional) one time.
- `npm run lint` : runs `tslint` on the project files.
- `npm run e2e` : "ng e2e",
- `npm run compodoc` : generates a compodoc detailled documentation folder.
- `npm run build-prod` : builds psw using the production environment (which is the vps env ).
- `npm run buildCdgkTest` : builds psw using the CdgkTest env (OnPremise Server at CDGK)
- `npm run buildCdgkProd` : builds psw using the CdgkProd env (OnPremise Server at CDGK)
- `upgrade-version` : bumps the app version and generated changelog after every CdgkProd deployment.

<b>Docker</b>
<p>
  Currently we're not using any containers environment, but there is a basic configuration for docker in the project.
</p>

#  Structure 

The PSW workspace consists of multiple projects with shared modules.

```
📂 projects
📂 src
    📂 app 
        📂 auth 
        📂 core 
        📂 modules
            📂 angular-material
            📂 apex (Apex charts implementation)
            📂 main (self contained components)
                📂 footer
                📂 header
                📂 home
            📂 math-jax (Math jax implementation for math formulas support)
        📂 stylesheets
```

The project forlder contains an angular sub-project. Each reflects a group of business modules and apps.
# ✅ PSW Sub-Project

<b>Angular CLI command</b>

```
  ng generate application Pricing –-routing
```

<b>Injecting sub-project in main application</b>

Each project contains a full Angular definition with its proper app and routing modules. In order to inject the generated projects in the main application we need to add a seperate module definition, his class contains the @NgModule metadata, but with no information. The class uses the forRoot() convention which returns a ModuleWithProviders instance. The @NgModule returned refers back to the original AppModule class and metadata. The providers value is an empty array.

```
@NgModule({})
export class MarketDataSharedModule {
  static forRoot(): ModuleWithProviders<AppModule> {
    return {
      ngModule: AppModule,
      providers: [],
    };
  }
}
```

After the definition of the project's new shared module, we can easily import it in the main application. 

```
imports: [
  BrowserModule,
  AppRoutingModule,
  MarketDataSharedModule.forRoot(),
]
```

With the submodules added into our main application, we get to use all the providers, components, declarations, and imports from the sub-application in the main application.

<b>Routing</b>

In order to share routes between sub-projects in the main application, we need to import the module using the forRoot() convention in the main application AppRoutingModule.

```
imports: [
    RouterModule.forRoot(routes),
    MarketDataSharedModule.forRoot(),
]
```

then we can lazy load the sub-project module using a path.

```
 {
    path: "market-data",
    loadChildren: () =>
      import("../../projects/MarketData/src/app/app.module").then(
        (m) => m.MarketDataSharedModule
      ),
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "marketdata", areas: [] },
  }
```

<b>Sidebar</b>

Each PSW sub-project contains an implementation of *PswSidebar*, which contains routes to the apps and modules in sub-project. Consequently, each app contains its proper *PswSidebar* implementation.

In order for the sidebar to work correctly, it two inputs :

*title* : the title of the sidebar.

*TREE_DATA* : list of **MenuNode** objects.

```
export class MenuNode {
  name: string;
  route: string;
  sidebar: string;
  icon: string;
  children?: MenuNode[];
  active: boolean;
  ext: boolean;
  project: string;
  areas: string[];
}
```

The sidebar template should contains a call to *PswSidebar* selector along with two inputs.

```
<app-cmd-sidebar [dataSource]="TREE_DATA" title="Referential Data"></app-cmd-sidebar>
```

# PSW CRUD Component Structure

**Angular Cli command**


To add a component to a sub-project, we can use the following command : 

```
ng g c example-component --project=Referential
ng g s example-component/services/example --project=Referential
```

**Struture**

```
📂 example-component
    📂 dialogs
        📂 add
        📂 edit
        📂 details
    📂 models
        📂 search 
            📄 search-criteria.model.ts
        📄 model.model.ts
        📄 model-audit.model.ts
        📄 model-dto.model.ts
    📂 services
        📂 audit
            example-audit.service.ts
        📄 example.service.ts
    📄 example-component.component.ts
    📄 example-component.component.scss
    📄 example-component.component.html
```

**Component**



# Business Modules 

A business module is a set of projects that are aligned with the same ...

There are 6 business modules : 
- Data
  - Referential 
  - Pricing Data
  - Market Data
  - Deals
- Analytics
  - Pricers
  - PnL Analysis
- Solutions
  - Deal check
  - CapVar
- Support
- Documentation 
  - PlatformDocs
  - Technical Documentation
- Security

# Core Module 

The *Core* Module is a shared module that contains 
