import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material';
import { Bond } from 'projects/ReferentialData/src/app/bonds/models/bond.model';
import { BondService } from 'projects/ReferentialData/src/app/bonds/services/bond.service';
import { BondSearchCriteria } from 'projects/ReferentialData/src/app/entities/models/bond-search-criteria.model';
import { BondPricerCurveType, BondPricingSearchCriteria } from './models/bond-pricer-criteria.model';

@Component({
  selector: 'app-bond-pricer',
  templateUrl: './bond-pricer.component.html',
  styleUrls: ['./bond-pricer.component.scss']
})
export class BondPricerComponent implements OnInit {
  isLoadingResults: boolean = false
  isEmptyResults: boolean = false
  expanded: boolean = true

  criteria : BondPricingSearchCriteria;
  bonds : Bond[] = []
  curves = BondPricerCurveType


  listData : MatTableDataSource<any>;
  displayedColumns: string[]=[]



  constructor(private bondService :BondService) { }

  ngOnInit(): void {
    this.fillLists();
    this.criteria =  new BondPricingSearchCriteria();
  }

  fillLists() : void{
    let validCriteria = new BondSearchCriteria();
    validCriteria.IsValid = true;
    this.bondService.Search(validCriteria,1,25).subscribe(res => {
      this.bonds = res
    })
  }

}
