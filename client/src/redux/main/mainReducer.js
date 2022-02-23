import { ACTIONS } from './_constants';
import { getNewId } from '../../utils/strings';

const initialState = {
  theme: 'dark',
  locale: process.env.APP_DEFAULT_LOCALE,
  translationName: process.env.APP_DEFAULT_LOCALE_NAME,
  i18n: {
    loading: false,
    error: null,
    data: {}
  },
  messages: {
    top: [],
    bottom: []
  }
};

export default (state = initialState, action = {}) => {
  switch (action.type) {
    case ACTIONS.SET_THEME:
      return {
        ...state,
        theme: action.payload.theme
      };
    case ACTIONS.SET_I18N_LOADING:
      return {
        ...state,
        i18n: {
          ...state.i18n,
          loading: true
        }
      };
    case ACTIONS.SET_I18N_SUCCESS:
      return {
        ...state,
        i18n: {
          data: action.payload.data[0],
          error: null,
          loading: false
        },
        locale: action.payload.data[0].locale,
        localeName: action.payload.data[0].localeName
      };
    case ACTIONS.SET_I18N_FAILURE:
      return {
        ...state,
        i18n: {
          ...state.i18n,
          loading: false,
          error: action.payload.error
        }
      };
    case ACTIONS.SHOW_MESSAGE_BOX:
      return {
        ...state,
        messages: Object.assign(state.messages, {
          [action.payload.data.position]: [
            ...state.messages[action.payload.data.position],
            { id: getNewId('message'), ...action.payload.data }
          ]
        })
      };
    case ACTIONS.REMOVE_MESSAGE_BOX:
      return {
        ...state,
        messages: Object.assign(state.messages, {
          [action.payload.position]: state.messages[action.payload.position].filter(
            (message) => message.id !== action.payload.id
          )
        })
      };
    default:
      return state;
  }
};
