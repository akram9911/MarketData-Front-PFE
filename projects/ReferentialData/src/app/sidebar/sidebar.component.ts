import { Component, OnInit } from "@angular/core";
import { BasicTypes } from "../basic/services/basic-factory";
import { MenuNode } from "src/app/core/ui/models/tree.model";

@Component({
  selector: "app-sidebar",
  template: `
    <app-cmd-sidebar
      [dataSource]="TREE_DATA"
      title="Referential Data"
    ></app-cmd-sidebar>
  `
})
export class SidebarComponent {
  sidebar = "ref-data-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Overview",
      route: "ref-data/home",
      icon: "dashboard",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Bonds",
      route: "ref-data/bonds",
      icon: "folder",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Equities",
      route: "ref-data/actions",
      icon: "attach_money",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Corporate Actions",
      route: "ref-data/ost",
      icon: "visibility",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Entities",
      route: "ref-data/tiers",
      icon: "people",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Conventions",
      route: "",
      icon: "menu_book",
      children: [
        {
          name: "Calendars",
          route: "ref-data/basic/" + BasicTypes.Calendar,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Frequencies",
          route: "ref-data/basic/" + BasicTypes.Frequency,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Date Rollings",
          route: "ref-data/basic/" + BasicTypes.DateRolling,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Day Counts",
          route: "ref-data/basic/" + BasicTypes.DayCount,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Day Types",
          route: "ref-data/basic/" + BasicTypes.DayType,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        }
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Common",
      route: "",
      icon: "view_module",
      children: [
        {
          name: "Asset Classes",
          route: "ref-data/basic/" + BasicTypes.AssetClasses,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Bond Sub Classes",
          route: "ref-data/basic/" + BasicTypes.BondSubClass,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Forms",
          route: "ref-data/basic/" + BasicTypes.Forms,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Equity Classes",
          route: "ref-data/basic/" + BasicTypes.EquityClasses,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Equity Types",
          route: "ref-data/basic/" + BasicTypes.EquityTypes,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Countries",
          route: "ref-data/basic/" + BasicTypes.Countries,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Currencies",
          route: "ref-data/basic/" + BasicTypes.Currencies,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Sectors",
          route: "ref-data/basic/" + BasicTypes.Sectors,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Seniorities",
          route: "ref-data/basic/" + BasicTypes.Seniorities,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Indexations",
          route: "ref-data/basic/" + BasicTypes.Indexations,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Modes",
          route: "ref-data/basic/" + BasicTypes.Modes,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Amortization Modes",
          route: "ref-data/basic/" + BasicTypes.AmortizationModes,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "CorpAction Types",
          route: "ref-data/basic/" + BasicTypes.CorpActionTypes,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Swift Codes",
          route: "ref-data/basic/" + BasicTypes.SwiftCodes,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Option Styles",
          route: "ref-data/basic/" + BasicTypes.OptionStyles,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Settlements",
          route: "ref-data/basic/" + BasicTypes.Settlements,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Quotation Modes",
          route: "ref-data/basic/" + BasicTypes.QuotationModes,
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        }
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },

    {
      name: "Configuration",
      route: "ref-data",
      icon: "build",
      children: [
        {
          name: "Holiday Rules",
          route: "ref-data/configuration/holidays-rule",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Default Values",
          route: "ref-data/configuration/default-values",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Required Fields (CorpActions)",
          route: "ref-data/configuration/required-fields",
          icon: "keyboard_arrow_right",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },{
          name: "Mock Data",
          route: "ref-data/seed",
          icon: "cloud_download",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false
        }
        ,{
          name: "Label Configuration",
          route: "ref-data/label-config",
          icon: "cloud_download",
          children: [],
          active: true,
          sidebar: this.sidebar,
          ext: false
        }
      ],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Import Data",
      route: "ref-data/import",
      icon: "cloud_upload",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "System Dashboard",
      route: "ref-data/tech-dashboard",
      icon: "dns",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "FAQ",
      route: "ref-data/help",
      icon: "help",
      children: [],
      active: true,
      sidebar: this.sidebar,
      ext: false
    }
  ];

  constructor() {}
}
