import { USER } from './user';

export class UserApiState {
  user: USER | {};
  users: USER[];

  constructor() {
    this.user = {};
    this.users = [];
  }
}

export class UserSelection {
  id: number[];
  constructor() {
    this.id = [];
  }
}
