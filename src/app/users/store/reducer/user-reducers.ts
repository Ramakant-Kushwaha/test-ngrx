import { USER } from '../../models/user';
import * as UserAction from '../action/user-actions';

export const initialState: USER = new USER();

export function reducer(
  state: USER = initialState,
  action: UserAction.Actions
) {
  switch (action.type) {
    case UserAction.ADD_USER_INTO_LIST:
      return action.payload;

    case UserAction.ADD_USER_INTO_LIST_SUCCESS:
      return state;

    default:
      return state;
  }
}
