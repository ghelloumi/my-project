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
		config.module.rules.push({
			test: /(src|styleguide).+\.scss$/,
			loaders: [
				'style-loader',
				'css-modules-typescript-loader',
				{
					loader: 'css-loader',
					options: {
						importLoaders: 1,
						modules: true,
					},
				},
				'sass-loader',
			],
		});

		return config;
	},
}
