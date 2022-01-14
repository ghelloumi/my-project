const path = require('path');

const CURRENT_WORKING_DIR = process.cwd();
const config = {
  mode: 'production',
  entry: [path.join(CURRENT_WORKING_DIR, 'app/client/index.js')],
  output: {
    path: path.join(CURRENT_WORKING_DIR, '/dist'),
    filename: 'clientAppBundle.js',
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
