import * as UserAction from '../action/user-actions';

export const initialState: number[] = [];

export function reducer(
  state: number[] = initialState,
  action: UserAction.Actions
) {
  switch (action.type) {
    case UserAction.ADD_USERS_TO_SELECTION_LIST: {
      if (state.includes(action.id)) {
        return state.filter((ids) => ids !== action.id);
      } else {
        return [...state, action.id];
      }
    }

    default:
      return state;
  }
}
