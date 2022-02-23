import PropTypes from 'prop-types';
import { ThemeProvider } from 'styled-components';
import { selectTheme } from '../../redux/main/mainSelectors';
import theme from '../theme/theme';
import GlobalStyle from '../theme/GlobalStyle';

const ThemeConfig = ({ children }) => {
  const myTheme = selectTheme();
  return (
    <ThemeProvider theme={theme(myTheme)}>
      <GlobalStyle />
      {children}
    </ThemeProvider>
  );
};

ThemeConfig.propTypes = {
  children: PropTypes.node.isRequired
};

export default ThemeConfig;
