const path = require('path');
const webpack = require('webpack');

const CURRENT_WORKING_DIR = process.cwd();
require('dotenv').config();

const env = Object.keys(process.env)
	.filter((key) => key.startsWith('APP_'))
	.reduce((a, v) => ({ ...a, [v]: JSON.stringify(process.env[v]) }), {});

const projectName = process.env.APP_NAME || 'my-app';

const config = {
	name: projectName,
	mode: 'development',
	devtool: 'eval-source-map',
	entry: {
		client_app: [
			'webpack-hot-middleware/client?reload=true',
			path.join(CURRENT_WORKING_DIR, '/apps/client/index.js')
		],
		translations_app: [
			'webpack-hot-middleware/client?reload=true',
			path.join(CURRENT_WORKING_DIR, '/apps/translations/index.js')
		]
	},
	output: {
		path: path.join(CURRENT_WORKING_DIR, '/dist'),
		filename: '[name].bundle.js',
		publicPath: '/dist/'
	},
	module: {
		rules: [
			{
				test: /\.(js|jsx)?$/,
				exclude: /node_modules/,
				use: ['babel-loader']
			},
			{
				test: /\.scss$/,
				use: ['style-loader', 'css-loader']
			}
		]
	},
	plugins: [
		new webpack.HotModuleReplacementPlugin(),
		new webpack.DefinePlugin({ process: { env } }),
		new webpack.DefinePlugin({
			__isBrowser__: 'true'
		})
	],
	resolve: {
		alias: {
			'react-dom': '@hot-loader/react-dom'
		}
	}
};
module.exports = config;
