import PropTypes from 'prop-types';
import ThemeConfig from './ThemeConfig';
import StoreConfig from './StoreConfig';
import MessageBoxConfig from './MessageBoxConfig';
import IntlConfig from './IntlConfig';
import MountedProviderConfig from './MountedProviderConfig';

const Config = ({ children }) => (
	<MountedProviderConfig>
		<StoreConfig>
			<IntlConfig>
				<ThemeConfig>
					<MessageBoxConfig>{children}</MessageBoxConfig>
				</ThemeConfig>
			</IntlConfig>
		</StoreConfig>
	</MountedProviderConfig>
);

Config.propTypes = {
	children: PropTypes.node.isRequired
};

export default Config;
