import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { SEARCH_BAR_CONFIG } from './models/configuration';
import { CarService } from './services/car.service';
import { SearchService } from './services/search.service';
import { HomeComponent } from './components/home/home.component';

// Platform 
// Root
// Node 
// Null



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HomeComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  providers: [
    {
      provide: SearchService, useClass: CarService,
    },
    {
      provide: SEARCH_BAR_CONFIG, useValue: () => { label: "Test"} 
    }
  ]
})
export class AppComponent {
  title = 'angular-search-bar';
}
