import { Component, OnInit } from "@angular/core";
import { MatTreeFlatDataSource, MatTreeFlattener } from "@angular/material";
import { FlatTreeControl } from "@angular/cdk/tree";
import { MenuNode, FlatNode } from "src/app/core/ui/models/tree.model";
import { Router } from "@angular/router";
import { BasicTypes } from "../basic/services/basic-factory.service";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";

@Component({
  selector: "app-sidebar",
  template: `
    <app-cmd-sidebar [dataSource]="TREE_DATA" title="Deals"></app-cmd-sidebar>
  `
})
export class SidebarComponent {
  sidebar = "deals-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Dashboard",
      route: "deals/home",
      icon: "dashboard",
      children: [],
      active:  this.claimVerifier.VerifiyWithArea('deals', null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Bond",
      route: "deals/bonds",
      icon: "folder",
      children: [],
      active:  this.claimVerifier.VerifiyWithArea('deals', null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Equity",
      route: "deals/equity",
      icon: "folder_special",
      children: [],
      active:  this.claimVerifier.VerifiyWithArea('deals', null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Fx Spot",
      route: "deals/fxspots",
      icon: "attach_money",
      children: [],
      active:  this.claimVerifier.VerifiyWithArea('deals', null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Fx Forward",
      route: "deals/fxforwards",
      icon: "trending_up",
      children: [],
      active:  this.claimVerifier.VerifiyWithArea('deals', null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Swaps",
      route: "deals/swaps",
      icon: "repeat",
      children: [],
      active:  this.claimVerifier.VerifiyWithArea('deals', null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Repos",
      route: "deals/repos",
      icon: "request_quote",
      children: [],
      active:  this.claimVerifier.VerifiyWithArea('deals', null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Interbank",
      route: "deals/iams",
      icon: "apartment",
      children: [],
      active:  this.claimVerifier.VerifiyWithArea('deals', null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Common",
      route: "",
      icon: "menu_book",
      children: [
        {
          name: "Folders",
          route: "deals/basic/" + BasicTypes.Folder,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Clearing Mode",
          route: "deals/basic/" + BasicTypes.ClearingMode,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "CounterParty",
          route: "deals/basic/" + BasicTypes.CounterParty,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Leg Types",
          route: "deals/basic/" + BasicTypes.LegType,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Floating Rates",
          route: "deals/basic/" + BasicTypes.FloatingRate,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Users",
          route: "deals/basic/" + BasicTypes.User,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Currency",
          route: "deals/basic/" + BasicTypes.Currency,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Seller",
          route: "deals/basic/" + BasicTypes.Seller,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Puposes",
          route: "deals/basic/" + BasicTypes.Purpose,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Correspondants",
          route: "deals/basic/" + BasicTypes.Correspondant,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Deal Statuses",
          route: "deals/basic/" + BasicTypes.DealStatus,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Deal Types",
          route: "deals/basic/" + BasicTypes.DealType,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Input Modes",
          route: "deals/basic/" + BasicTypes.InputMode,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Brokers",
          route: "deals/basic/" + BasicTypes.Broker,
          icon: "keyboard_arrow_right",
          active:  this.claimVerifier.VerifiyWithArea('deals', null),
          sidebar: this.sidebar,
          ext: false
        },
      ],
      active:  this.claimVerifier.VerifiyWithArea('deals', null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Mock Data",
      route: "deals/seed",
      icon: "file_copy",
      children: [],
      active:  this.claimVerifier.VerifiyWithArea('deals', ['seed','seedexport']),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Jobs Management",
      route: "deals/jobs",
      icon: "attach_money",
      children: [],
      active:  this.claimVerifier.VerifiyWithArea('deals', ['config']),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Labels Configuration",
      route: "deals/label-config",
      icon: "attach_money",
      children: [],
      active:  this.claimVerifier.VerifiyWithArea('deals', ['config']),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "FAQ",
      route: "deals/help",
      icon: "help",
      children: [],
      active:  this.claimVerifier.VerifiyWithArea('deals', null),
      sidebar: this.sidebar,
      ext: false
    }
  ];
  constructor(private claimVerifier : ClaimVerifier) {}
}
