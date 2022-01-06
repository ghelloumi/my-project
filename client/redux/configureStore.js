import { applyMiddleware, createStore, combineReducers } from 'redux';
import thunk from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension';
import state from './reducers';

const enhancer =
  process.env.APP_ENV === 'local'
    ? composeWithDevTools(applyMiddleware(thunk))
    : applyMiddleware(thunk);

const reducers = combineReducers({
  state
});

export default function configureStore(preloadedStore) {
  return createStore(reducers, preloadedStore, enhancer);
}
