import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { NgxsModule } from '@ngxs/store';
import { NgxsStoragePluginModule } from '@ngxs/storage-plugin';

import { AppComponent } from './app.component';
import { PollutionListComponent } from './components/pollution-list/pollution-list.component';
import { PollutionFormComponent } from './components/pollution-form/pollution-form.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserFormComponent } from './components/user-form/user-form.component';

import { PollutionService } from './services/pollution.service';
import { UserService } from './services/user.service';
import { FavoritesState } from './store/favorites.state';

// Configuration des routes
const routes: Routes = [
  { path: '', redirectTo: '/pollutions', pathMatch: 'full' },
  { path: 'pollutions', component: PollutionListComponent },
  { path: 'pollutions/new', component: PollutionFormComponent },
  { path: 'pollutions/edit/:id', component: PollutionFormComponent },
  { path: 'favorites', component: PollutionListComponent },
  { path: 'users', component: UserListComponent },
  { path: 'users/new', component: UserFormComponent }
];

@NgModule({
  declarations: [
    AppComponent,
    PollutionListComponent,
    PollutionFormComponent,
    UserListComponent,
    UserFormComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes),
    NgxsModule.forRoot([FavoritesState]),
    NgxsStoragePluginModule.forRoot({
      key: 'favorites'
    })
  ],
  providers: [
    PollutionService,
    UserService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
