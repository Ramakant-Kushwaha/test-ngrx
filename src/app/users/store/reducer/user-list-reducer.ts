import { USER } from '../../models/user';
import * as UserAction from '../action/user-actions';

export const initialState: USER[] = [
  {
    id: 1,
    userName: 'John',
    status: 'ACTIVE',
    selection: false,
    firstName: 'John',
    lastName: 'Doe',
  },
  {
    id: 2,
    userName: 'Rohit',
    status: 'INACTIVE',
    selection: false,
    firstName: 'Rohit',
    lastName: 'Sharma',
  },
];

export function reducer(
  state: USER[] = initialState,
  action: UserAction.Actions
) {
  switch (action.type) {
    case UserAction.LOAD_USER_LIST:
      return initialState;

    case UserAction.LOAD_USER_LIST_SUCCESS:
      return action.payload;

    default:
      return state;
  }
}
