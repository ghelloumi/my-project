import { Provider } from 'react-redux';
import PropTypes from 'prop-types';
import configureStore from '../../redux/configureStore';

const StoreConfig = ({ children }) => {
  const store = configureStore();

  return <Provider store={store}>{children}</Provider>;
};

StoreConfig.propTypes = {
  children: PropTypes.node.isRequired
};

export default StoreConfig;
