import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SearchService } from '../../services/search.service';
import { SEARCH_BAR_CONFIG } from '../../models/configuration';

@Component({
  selector: 'app-search-bar',
  imports: [],
  template: `<p>search-bar works!</p>`,
  styleUrl: './search-bar.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchBarComponent {

  protected readonly searchService = inject(SearchService);

  protected readonly config = inject(SEARCH_BAR_CONFIG);

  protected onSearch() {
    this.searchService.search()
  }
 }
