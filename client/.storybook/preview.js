import { addDecorator, addParameters } from '@storybook/react';
import { WithThemeProvider } from 'storybook-addon-styled-components-themes';
import theme from '../src/config/theme/theme';

export const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/
    }
  }
};

addParameters({
  styledComponentsThemes: {
    /**
     * Themes
     */
    themes: [theme('light'), theme('dark')],
    initialTheme: 1,
    label: 'Theme chooser'
  }
});

addDecorator((Story) => (
  <WithThemeProvider>
    <Story />
  </WithThemeProvider>
));
