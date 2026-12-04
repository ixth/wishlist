const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = (env, argv) => ({
  entry: './src/index.tsx',
  resolve: { extensions: ['.ts', '.tsx', '.js'] },
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename:
      argv.mode === 'production' ? '[name].[contenthash:8].js' : '[name].js',
    clean: true,
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: [
              [
                '@babel/preset-react',
                {
                  runtime: 'automatic',
                  development: argv.mode !== 'production',
                },
              ],
              '@babel/preset-typescript',
            ],
          },
        },
      },
      {
        test: /\.css$/,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              // Only *.module.css files are treated as CSS modules.
              modules: {
                auto: true,
                namedExport: true,
                localIdentName:
                  argv.mode === 'production'
                    ? '[hash:base64:6]'
                    : '[name]__[local]--[hash:base64:4]',
              },
            },
          },
        ],
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({ template: './src/index.html' }),
    new CopyWebpackPlugin({ patterns: [{ from: 'api', to: 'api' }] }),
  ],
  devServer: { static: false, open: false },
  devtool: argv.mode === 'production' ? false : 'eval-source-map',
});
