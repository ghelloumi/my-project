import { ACTIONS } from '../constants/actions';

export const exampleAction = (data) => ({
  type: ACTIONS.EXAMPLE,
  payload: { data }
});
