import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { take } from 'rxjs';
import { UserState } from './models/user';
import * as fromUserAction from './store/action/user-actions';
import * as fromUserSelection from './store/selectors/user-selector';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent {
  constructor(private store: Store<UserState>, private router: Router) {}

  addUsers() {
    this.router.navigate(['users', 'create']);
  }

  showUserList() {
    this.router.navigate(['users', 'list']);
  }

  removeColumn() {}

  public removeUser() {
    this.store
      .select(fromUserSelection.getSelectedUserId)
      .pipe(take(1))
      .subscribe((res) => {
        res.forEach((id) => {
          this.store.dispatch(new fromUserAction.RemoveUser(id));
        });
      });
  }

  refreshUserList() {
    this.store.dispatch(new fromUserAction.LoadUserList());
  }
}
