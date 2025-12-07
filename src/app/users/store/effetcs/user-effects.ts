import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, mergeMap, switchMap } from 'rxjs';
import { USER } from '../../models/user';
import { UserApiService } from '../../services/user-api.service';
import * as UserAction from '../action/user-actions';

@Injectable()
export class UserEffects {
  constructor(public actions$: Actions, private us: UserApiService) {}

  loadUserList$ = createEffect(() =>
    this.actions$.pipe(
      ofType<UserAction.LoadUserList>(UserAction.LOAD_USER_LIST),
      switchMap(() => {
        return this.us
          .getUsersList()
          .pipe(map((res: USER[]) => new UserAction.LoadUserListSuccess(res)));
      })
    )
  );

  deleteUserFromList$ = createEffect(() =>
    this.actions$.pipe(
      ofType<UserAction.RemoveUser>(UserAction.REMOVE_USER_FROM_LIST),
      map((action) => {
        return action.id;
      }),
      mergeMap((id) => {
        return this.us
          .removeUser(id)
          .pipe(map((res) => new UserAction.LoadUserList()));
      })
    )
  );

  addUserInFrom$ = createEffect(() =>
    this.actions$.pipe(
      ofType<UserAction.AddUser>(UserAction.ADD_USER_INTO_LIST),
      map((action) => action.payload),
      switchMap((action) => {
        return this.us
          .addUser(action)
          .pipe(map(() => new UserAction.AddUserSuccess()));
      })
    )
  );
}
