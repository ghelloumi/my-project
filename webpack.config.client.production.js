const path = require('path');

const apps = å;

const CURRENT_WORKING_DIR = process.cwd();
const config = {
  mode: 'production',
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
    filename: '[name].[contenthash].bundle.js',
    publicPath: '/dist/'
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: ['babel-loader']
      }
    ]
  }
};
module.exports = config;
