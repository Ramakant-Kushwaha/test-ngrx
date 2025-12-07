import { USER } from '../../models/user';

export const LOAD_USER_LIST = 'LOAD_USER_LIST';
export const LOAD_USER_LIST_SUCCESS = 'LOAD_USER_LIST_SUCCESS';
export const ADD_USER_INTO_LIST_SUCCESS = 'ADD_USER_INTO_LIST_SUCCESS';
export const ADD_USER_INTO_LIST = 'ADD_USER_INTO_LIST';
export const REMOVE_USER_FROM_LIST = 'REMOVE_USER_FROM_LIST';
export const REMOVE_USER_FROM_LIST_SUCCESS = 'REMOVE_USER_FROM_LIST_SUCCESS';
export const ADD_USERS_TO_SELECTION_LIST = 'ADD_USERS_TO_SELECTION_LIST';

export class LoadUserList {
  public type: string = LOAD_USER_LIST;
  constructor() {}
}

export class LoadUserListSuccess {
  public type: string = LOAD_USER_LIST_SUCCESS;
  constructor(public payload: USER[]) {}
}

export class AddUser {
  public type: string = ADD_USER_INTO_LIST;
  constructor(public payload: USER) {}
}

export class AddUserSuccess {
  public type: string = ADD_USER_INTO_LIST_SUCCESS;
  constructor() {}
}

export class RemoveUser {
  public type: string = REMOVE_USER_FROM_LIST;
  constructor(public id: number) {}
}

export class AddUserToSelection {
  public type: string = ADD_USERS_TO_SELECTION_LIST;
  constructor(public id: number) {}
}

export type Actions = LoadUserList &
  AddUser &
  RemoveUser &
  AddUserSuccess &
  LoadUserListSuccess &
  AddUserToSelection;
