import { Component } from '@angular/core';
import { Select } from '@ngxs/store';
import { Observable } from 'rxjs';
import { FavoritesState } from './store/favorites.state';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Gestion des Pollutions';

  @Select(FavoritesState.getFavoritesCount) favoritesCount$!: Observable<number>;
}
