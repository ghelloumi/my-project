import { ACTIONS } from './_constants';

// Themes
export const setThemeAction = (theme) => ({
	type: ACTIONS.SET_THEME,
	payload: { theme }
});

// I18n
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
