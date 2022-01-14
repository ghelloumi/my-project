import { ACTIONS } from '../../constants/actions';

export const setThemeAction = (theme) => ({
  type: ACTIONS.SET_THEME,
  payload: { theme }
});
