import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { InjectionToken, NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { RouterModule, Routes } from '@angular/router';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { combineReducersEnhanced } from 'combine-reducers-enhanced';
import { CreateEditUserComponent } from './create-edit-user/create-edit-user.component';
import { UserApiService } from './services/user-api.service';
import { UserEffects } from './store/effetcs/user-effects';
import { reducers } from './store/reducer';
import { UsersListComponent } from './users-list/users-list.component';
import { UsersComponent } from './users.component';

const routes: Routes = [
  {
    path: '',
    component: UsersComponent,
    children: [
      {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full',
      },
      {
        path: 'list',
        component: UsersListComponent,
      },
      {
        path: 'create',
        component: CreateEditUserComponent,
      },
      {
        path: 'edit/:id',
        component: CreateEditUserComponent,
      },
    ],
  },
];

export const USERS_TOKEN = new InjectionToken('USER-REDUCERS');

export function getUserReducers(): any {
  return combineReducersEnhanced(reducers);
}

@NgModule({
  declarations: [UsersComponent, UsersListComponent, CreateEditUserComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    MatButtonModule,
    MatTableModule,
    MatCheckboxModule,
    StoreModule.forFeature('users', USERS_TOKEN),
    EffectsModule.forFeature([UserEffects]),
    HttpClientModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule,
  ],
  providers: [
    UserEffects,
    UserApiService,
    {
      provide: USERS_TOKEN,
      useFactory: getUserReducers,
    },
  ],
})
export class UsersModule {}
