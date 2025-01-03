import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SearchBarComponent } from '../search-bar/search-bar.component';
import { SEARCH_BAR_CONFIG } from '../../models/configuration';
import { CarService } from '../../services/car.service';
import { SearchService } from '../../services/search.service';
import { BikeService } from '../../services/bike.service';

@Component({
  selector: 'app-home',
  imports: [SearchBarComponent],
  template: `<app-search-bar></app-search-bar>`,
  styleUrl: './home.component.css',
  providers: [
    {
      provide: SearchService, useClass: BikeService,
    },
    {
      provide: SEARCH_BAR_CONFIG, useValue: () => { label: "Test"} 
    }
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent { }
