import PropTypes from 'prop-types';
import IntlConfig from './IntlConfig';
import ThemeConfig from './ThemeConfig';
import StoreConfig from './StoreConfig';
import MessageBoxConfig from './MessageBoxConfig';

const Config = ({ children }) => (
	<StoreConfig>
		<IntlConfig>
			<ThemeConfig>
				<MessageBoxConfig>{children}</MessageBoxConfig>
			</ThemeConfig>
		</IntlConfig>
	</StoreConfig>
);

Config.propTypes = {
	children: PropTypes.node.isRequired
};

export default Config;
