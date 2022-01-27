import { render } from 'react-dom';
import Config from './config/controllers/Config';

import App from './App';

render(
	<Config>
		<App />
	</Config>,
	document.getElementById('root')
);
