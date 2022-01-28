const webpack = require("webpack");
const custom = require('../webpack.config.client.js');
require('dotenv').config();

module.exports = {
  "stories": [
    "../apps/client/**/*.stories.mdx",
    "../apps/client/**/*.stories.@(js|jsx|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "storybook-addon-styled-components-themes/register"
  ],
  "framework": "@storybook/react",
	"webpackFinal": async config => {
		return {
			...config,
			module: { ...config.module, rules: custom.module.rules }
		};
	},
}
