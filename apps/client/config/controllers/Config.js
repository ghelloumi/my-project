import { BrowserRouter } from 'react-router-dom';
import IntlConfig from './IntlConfig';
import ThemeConfig from './ThemeConfig';
import StoreConfig from './StoreConfig';
import MessageBoxConfig from './MessageBoxConfig';
import RouterConfig from './RouterConfig';

const Config = () => (
	<StoreConfig>
		<IntlConfig>
			<ThemeConfig>
				<MessageBoxConfig>
					<BrowserRouter>
						<RouterConfig />
					</BrowserRouter>
				</MessageBoxConfig>
			</ThemeConfig>
		</IntlConfig>
	</StoreConfig>
);

export default Config;
