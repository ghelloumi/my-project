const path = require('path');
const webpack = require('webpack');

const CURRENT_WORKING_DIR = process.cwd();
require('dotenv').config();

const env = Object.keys(process.env)
  .filter((key) => key.startsWith('APP_'))
  .reduce((a, v) => ({ ...a, [v]: JSON.stringify(process.env[v]) }), {});

const clientConfig = {
  name: 'clientApp',
  mode: 'development',
  devtool: 'eval-source-map',
  entry: [
    'webpack-hot-middleware/client?reload=true',
    path.join(CURRENT_WORKING_DIR, '/apps/client/index.js')
  ],
  output: {
    path: path.join(CURRENT_WORKING_DIR, '/dist'),
    filename: 'clientAppBundle.js',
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
    new webpack.DefinePlugin({ process: { env } })
  ],
  resolve: {
    alias: {
      'react-dom': '@hot-loader/react-dom'
    }
  }
};
module.exports = clientConfig;
