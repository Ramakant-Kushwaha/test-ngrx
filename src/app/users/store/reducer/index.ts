import * as fromUserSelection from '../reducer/add-selection';
import * as fromListUsers from '../reducer/user-list-reducer';
import * as fromAddUser from '../reducer/user-reducers';

export const reducers = {
  api: {
    addUser: fromAddUser.reducer,
    users: fromListUsers.reducer,
  },
  ui: {
    id: fromUserSelection.reducer,
  },
};
