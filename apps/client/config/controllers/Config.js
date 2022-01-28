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
					<RouterConfig />
				</MessageBoxConfig>
			</ThemeConfig>
		</IntlConfig>
	</StoreConfig>
);

export default Config;
