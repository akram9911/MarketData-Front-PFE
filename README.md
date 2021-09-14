<h1 align="center">Platform.PSW</h1>

<p align="center">
  <img src="https://img.icons8.com/ios-filled/150/000000/angularjs.png" alt="angular-logo" width="120px" height="120px"/>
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
- Support (Previously Quantitative Research)
- PlatformDocs
</p>

# 🔨 Features 

- Lazy loading 
- Self-contained components
- Unit tests with Jest instead of Karma & Jasmine.
- e2e tests with Cypress instead of Protractor.
- Dynamic titles and content meta tags.
- Basic CRUD Component implementation
- Generic rest service with dyamic api url resolvers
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



