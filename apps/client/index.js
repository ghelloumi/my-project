import { render } from 'react-dom';
import { Provider } from 'react-redux';
import configureStore from './redux/configureStore';
import ConfigComponent from './ConfigComponent';

import App from './App';

const store = configureStore();

render(
	<Provider store={store}>
		<ConfigComponent>
			<App />
		</ConfigComponent>
	</Provider>,
	document.getElementById('root')
);
