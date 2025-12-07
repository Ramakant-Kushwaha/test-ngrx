import { UserApiState, UserSelection } from './user-api';

export class USER {
  userName: string;
  id: number;
  status: 'ACTIVE' | 'INACTIVE';
  selection: boolean;
  firstName: string;
  lastName: string;

  constructor(
    userName: string = '',
    id: number = -1,
    status: 'ACTIVE' | 'INACTIVE' = 'INACTIVE',
    selection: boolean = false,
    firstName: string = '',
    lastName: string = ''
  ) {
    this.userName = userName;
    this.id = id;
    this.status = status;
    this.selection = selection;
    this.firstName = firstName;
    this.lastName = lastName;
  }
}

export class UserState {
  public api: UserApiState;
  public ui: UserSelection;
  constructor() {
    this.api = new UserApiState();
    this.ui = new UserSelection();
  }
}
