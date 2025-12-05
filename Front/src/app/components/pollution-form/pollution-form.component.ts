import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PollutionService } from '../../services/pollution.service';
import { UserService } from '../../services/user.service';
import { Pollution } from '../../models/pollution.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-pollution-form',
  templateUrl: './pollution-form.component.html',
  styleUrls: ['./pollution-form.component.css']
})
export class PollutionFormComponent implements OnInit {
  pollutionForm!: FormGroup;
  users: User[] = [];
  isEditMode: boolean = false;
  pollutionId?: number;
  loading: boolean = false;
  submitError: string = '';

  typesPolluton = ['eau', 'air', 'sol', 'déchet', 'bruit', 'autre'];
  statuts = ['signalée', 'en cours', 'résolue'];

  constructor(
    private formBuilder: FormBuilder,
    private pollutionService: PollutionService,
    private userService: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.loadUsers();

    // Vérifier si on est en mode édition
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.pollutionId = +params['id'];
        this.loadPollution(this.pollutionId);
      }
    });
  }

  /**
   * Initialiser le formulaire
   */
  initForm(): void {
    this.pollutionForm = this.formBuilder.group({
      titre: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      type: ['', Validators.required],
      localisation: ['', Validators.required],
      latitude: [''],
      longitude: [''],
      statut: ['signalée'],
      userId: ['', Validators.required]
    });
  }

  /**
   * Charger la liste des utilisateurs
   */
  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des utilisateurs:', error);
      }
    });
  }

  /**
   * Charger une pollution pour l'édition
   */
  loadPollution(id: number): void {
    this.pollutionService.getPollutionById(id).subscribe({
      next: (pollution) => {
        this.pollutionForm.patchValue({
          titre: pollution.titre,
          description: pollution.description,
          type: pollution.type,
          localisation: pollution.localisation,
          latitude: pollution.latitude || '',
          longitude: pollution.longitude || '',
          statut: pollution.statut,
          userId: pollution.userId
        });
      },
      error: (error) => {
        console.error('Erreur lors du chargement de la pollution:', error);
        alert('Pollution non trouvée');
        this.router.navigate(['/pollutions']);
      }
    });
  }

  /**
   * Soumettre le formulaire
   */
  onSubmit(): void {
    if (this.pollutionForm.invalid) {
      Object.keys(this.pollutionForm.controls).forEach(key => {
        this.pollutionForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.submitError = '';

    const pollutionData: Pollution = {
      ...this.pollutionForm.value,
      latitude: this.pollutionForm.value.latitude || null,
      longitude: this.pollutionForm.value.longitude || null
    };

    if (this.isEditMode && this.pollutionId) {
      // Mise à jour
      this.pollutionService.updatePollution(this.pollutionId, pollutionData).subscribe({
        next: (response) => {
          console.log('Pollution mise à jour avec succès:', response);
          this.router.navigate(['/pollutions']);
        },
        error: (error) => {
          console.error('Erreur lors de la mise à jour:', error);
          this.submitError = 'Erreur lors de la mise à jour de la pollution';
          this.loading = false;
        }
      });
    } else {
      // Création
      this.pollutionService.createPollution(pollutionData).subscribe({
        next: (response) => {
          console.log('Pollution créée avec succès:', response);
          this.router.navigate(['/pollutions']);
        },
        error: (error) => {
          console.error('Erreur lors de la création:', error);
          this.submitError = 'Erreur lors de la création de la pollution';
          this.loading = false;
        }
      });
    }
  }

  /**
   * Annuler et retourner à la liste
   */
  cancel(): void {
    this.router.navigate(['/pollutions']);
  }

  /**
   * Vérifier si un champ a une erreur
   */
  hasError(fieldName: string, errorType: string): boolean {
    const field = this.pollutionForm.get(fieldName);
    return !!(field && field.hasError(errorType) && (field.dirty || field.touched));
  }
}
