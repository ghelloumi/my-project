import { ACTIONS } from '../constants/actions';

const initialState = {};

export default (state = initialState, action = {}) => {
  switch (action.type) {
    case ACTIONS.SET_THEME:
      return {
        ...state,
        theme: action.payload.theme
      };
    default:
      return state;
  }
};
