import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { USER, UserState } from '../models/user';
import * as fromUsersActions from '../store/action/user-actions';
import * as fromUsersList from '../store/selectors/user-selector';

@Component({
  selector: 'app-users-list',
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.css',
})
export class UsersListComponent {
  columns = [
    {
      columnDef: 'selection',
      header: 'Selection',
      cell: (element: USER) => ``,
      data: (element: USER) => `${element.id}`,
    },
    {
      columnDef: 'userName',
      header: 'User Name',
      cell: (element: USER) => `${element.userName}`,
      data: (element: USER) => `${element.userName}`,
    },
    {
      columnDef: 'lastName',
      header: 'Last Name',
      cell: (element: USER) => `${element.lastName}`,
      data: (element: USER) => `${element.lastName}`,
    },
    {
      columnDef: 'firstName',
      header: 'First Name',
      cell: (element: USER) => `${element.firstName}`,
      data: (element: USER) => `${element.firstName}`,
    },
    {
      columnDef: 'status',
      header: 'Status',
      cell: (element: USER) => `${element.status}`,
      data: (element: USER) => `${element.status}`,
    },
  ];
  displayedColumns = this.columns.map((c) => c.columnDef);

  public users$!: Observable<USER[]>;
  public selectedUserIds$!: Observable<number[]>;

  constructor(public store: Store<UserState>) {}

  ngOnInit(): void {
    this.store.dispatch(new fromUsersActions.LoadUserList());
    this.users$ = this.store.select(fromUsersList.getAllUsers);
    this.selectedUserIds$ = this.store.select(fromUsersList.getSelectedUserId);
  }

  public selectUserId(completed: boolean, id: any) {
    this.store.dispatch(new fromUsersActions.AddUserToSelection(+id));
  }
}
