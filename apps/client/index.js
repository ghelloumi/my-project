import ReactDOM from 'react-dom';
import Config from './config/controllers/Config';
import RouterConfig from './config/controllers/RouterConfig';

ReactDOM.hydrate(
	<Config>
		<RouterConfig />
	</Config>,
	document.getElementById('root')
);
