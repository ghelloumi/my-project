import { BrowserRouter } from 'react-router-dom';
import ThemeConfig from './ThemeConfig';
import StoreConfig from './StoreConfig';
import MessageBoxConfig from './MessageBoxConfig';
import IntlConfig from './IntlConfig';
import RouterConfig from './RouterConfig';

const Config = () => (
  <StoreConfig>
    <IntlConfig>
      <ThemeConfig>
        <BrowserRouter>
          <MessageBoxConfig>
            <RouterConfig />
          </MessageBoxConfig>
        </BrowserRouter>
      </ThemeConfig>
    </IntlConfig>
  </StoreConfig>
);

export default Config;
