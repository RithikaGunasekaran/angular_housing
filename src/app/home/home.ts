import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { IHousinglocation } from '../ihousinglocation';
import { Housing } from '../housing';

@Component({
  selector: 'app-home',
  imports: [CommonModule, HousingLocation],
  template: `
    <section>
      <form >
        <input type="text" placeholder="Filter by city" #filter>
        <button class="primary" type="button"
        (click)="filterResults(filter.value)"
        >Search</button>
      </form>
    </section>
    <section class="results">
      <app-housing-location 
      *ngFor="let i of filteredLocationList"
      [housingLocation]="i" ></app-housing-location>
    </section>
    
  `,
  styleUrl: './home.css'
})

export class Home {
  housingLocationList: IHousinglocation[] = [];
  housingService:  Housing= inject(Housing);


  filteredLocationList: IHousinglocation[] = [];
  // constructor() {
  //   this.housingLocationList =
  //    this.housingService.getAllHousingLocations();
  //    this.filteredLocationList = this.housingLocationList
  // }

  
  constructor() {
    this.housingService.getAllHousingLocations().then((housingLocationList: IHousinglocation[]) => {
      this.housingLocationList = housingLocationList;
      this.filteredLocationList = housingLocationList;
    });
  }
  filterResults(text: string){
    if(!text){
      this.filteredLocationList = this.housingLocationList;
      return;
    }
    this.filteredLocationList = this.housingLocationList.filter(
      housingLocation => 
        housingLocation?.city.toLowerCase().includes(text.toLowerCase())
    )
  }
}