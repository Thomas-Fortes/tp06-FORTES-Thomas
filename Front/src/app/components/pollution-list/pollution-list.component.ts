import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { PollutionService } from '../../services/pollution.service';
import { Pollution } from '../../models/pollution.model';
import { Store, Select } from '@ngxs/store';
import { Observable } from 'rxjs';
import { FavoritesState, AddFavorite, RemoveFavorite } from '../../store/favorites.state';

@Component({
  selector: 'app-pollution-list',
  templateUrl: './pollution-list.component.html',
  styleUrls: ['./pollution-list.component.css']
})
export class PollutionListComponent implements OnInit {
  pollutions: Pollution[] = [];
  loading: boolean = false;
  error: string = '';
  showFavoritesOnly: boolean = false;

  @Select(FavoritesState.getFavorites) favorites$!: Observable<Pollution[]>;

  constructor(
    private pollutionService: PollutionService,
    private router: Router,
    private route: ActivatedRoute,
    private store: Store
  ) { }

  ngOnInit(): void {
    this.route.url.subscribe(url => {
      this.showFavoritesOnly = url[0]?.path === 'favorites';
      this.loadPollutions();
    });
  }

  /**
   * Charger toutes les pollutions
   */
  loadPollutions(): void {
    if (this.showFavoritesOnly) {
      this.favorites$.subscribe(favorites => {
        this.pollutions = favorites;
      });
    } else {
      this.loading = true;
      this.error = '';

      this.pollutionService.getAllPollutions().subscribe({
        next: (data) => {
          this.pollutions = data;
          this.loading = false;
        },
        error: (error) => {
          console.error('Erreur lors du chargement des pollutions:', error);
          this.error = 'Erreur lors du chargement des pollutions';
          this.loading = false;
        }
      });
    }
  }

  /**
   * Supprimer une pollution
   */
  deletePollution(id: number | undefined): void {
    if (!id) return;

    if (confirm('Êtes-vous sûr de vouloir supprimer cette pollution ?')) {
      this.pollutionService.deletePollution(id).subscribe({
        next: () => {
          this.pollutions = this.pollutions.filter(p => p.id !== id);
          console.log('Pollution supprimée avec succès');
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          alert('Erreur lors de la suppression de la pollution');
        }
      });
    }
  }

  /**
   * Modifier une pollution
   */
  editPollution(id: number | undefined): void {
    if (!id) return;
    this.router.navigate(['/pollutions/edit', id]);
  }

  /**
   * Obtenir la classe CSS selon le statut
   */
  getStatusClass(statut: string | undefined): string {
    switch(statut) {
      case 'signalée': return 'status-signaled';
      case 'en cours': return 'status-progress';
      case 'résolue': return 'status-resolved';
      default: return '';
    }
  }

  /**
   * Vérifier si une pollution est en favoris
   */
  isFavorite(pollutionId: number | undefined): boolean {
    if (!pollutionId) return false;
    return this.store.selectSnapshot(FavoritesState.isFavorite)(pollutionId);
  }

  /**
   * Basculer le statut favori d'une pollution
   */
  toggleFavorite(pollution: Pollution): void {
    if (!pollution.id) return;

    if (this.isFavorite(pollution.id)) {
      this.store.dispatch(new RemoveFavorite(pollution.id));
    } else {
      this.store.dispatch(new AddFavorite(pollution));
    }
  }
}
