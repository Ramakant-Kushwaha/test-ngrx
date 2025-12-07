import { createFeatureSelector, createSelector } from '@ngrx/store';
import { USER, UserState } from '../../models/user';
import { UserApiState, UserSelection } from '../../models/user-api';

export const getUsersState = createFeatureSelector<UserState>('users');

export const getAPIState = createSelector(
  getUsersState,
  (state: UserState): UserApiState => state.api
);

export const UIState = createSelector(
  getUsersState,
  (state: UserState): UserSelection => state.ui
);

export const getAllUsers = createSelector(
  getAPIState,
  (state: UserApiState): USER[] => state.users
);

export const getSelectedUserId = createSelector(
  UIState,
  (state: UserSelection): number[] => state.id
);
