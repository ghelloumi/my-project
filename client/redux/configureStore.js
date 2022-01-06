import { applyMiddleware, createStore, combineReducers } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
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

const persistConfig = {
  key: 'root',
  storage
};

export default function configureStore(preloadedStore) {
  // const persistedReducer = persistReducer(persistConfig, reducers);
  // const store = createStore(persistedReducer, preloadedStore, enhancer);
  // return persistStore(store);

  return createStore(reducers, preloadedStore, enhancer);
}
