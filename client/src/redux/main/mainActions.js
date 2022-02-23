import { ACTIONS } from './_constants';

// Themes
export const setThemeAction = (theme) => ({
  type: ACTIONS.SET_THEME,
  payload: { theme }
});

// Load I18n
const setI18nActionLoading = () => ({
  type: ACTIONS.SET_I18N_LOADING
});

const setI18nActionSuccess = (data) => ({
  type: ACTIONS.SET_I18N_SUCCESS,
  payload: { data }
});

const setI18nActionFailure = (error) => ({
  type: ACTIONS.SET_I18N_FAILURE,
  payload: { error }
});

export const getTranslationServiceAction = (translationName) => async (dispatch, state) => {
  dispatch(setI18nActionLoading());

  try {
    const params = {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
      mode: 'cors',
      cache: 'default'
    };

    const response = await fetch(
      `/translations/get_translations?translationName=${
        translationName || state().mainReducer.translationName
      }`,
      params
    );
    const data = await response.json();
    dispatch(setI18nActionSuccess(data));
  } catch (error) {
    dispatch(setI18nActionFailure(error));
  }
};

// Message box
export const showMessageBoxAction = (data) => ({
  type: ACTIONS.SHOW_MESSAGE_BOX,
  payload: { data }
  // Data Example:
  // {
  // 	delay: 200000,
  // 	type: 'error',
  // 	message: 'message3',
  // 	position: 'top',
  // 	withProgress: true
  // }
});

export const removeMessageBoxAction = (id, position) => ({
  type: ACTIONS.REMOVE_MESSAGE_BOX,
  payload: { id, position }
});
