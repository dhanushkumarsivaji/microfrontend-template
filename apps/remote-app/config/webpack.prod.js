const path = require('path');
const { merge } = require('webpack-merge');
const { ModuleFederationPlugin } = require('@module-federation/enhanced');
const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const dotenv = require('dotenv');
const common = require('./webpack.common');
const deps = require('../package.json').dependencies;

const NODE_ENV = process.env.NODE_ENV || 'production';
dotenv.config({ path: path.resolve(__dirname, `../.env.${NODE_ENV}`) });

const microAppDomain = process.env.REACT_APP_MICRO_APP_DOMAIN || '';
const containerDomain = process.env.REACT_APP_SHELL_DOMAIN || '';

module.exports = merge(common, {
  mode: 'production',
  devtool: 'source-map',
  output: {
    path: path.resolve(__dirname, '../dist'),
    filename: '[name].[contenthash].js',
    publicPath: `${microAppDomain}/remote-app/`,
    clean: true,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'remoteApp',
      filename: 'remoteEntry.js',

      remotes: {
        shell: `shell@${containerDomain}/remoteEntry.js`,
      },

      exposes: {
        './App': './src/bootstrap',
      },

      shared: {
        ...Object.fromEntries(
          Object.entries(deps)
            .filter(([key]) => key !== 'react-router-dom')
            .map(([key, version]) => [key, { requiredVersion: version }]),
        ),
        react: { singleton: true, requiredVersion: deps.react },
        'react-dom': { singleton: true, requiredVersion: deps['react-dom'] },
      },
    }),
    process.env.ANALYZE === 'true' && new BundleAnalyzerPlugin(),
  ].filter(Boolean),
  optimization: {
    minimizer: [
      new TerserPlugin({ terserOptions: { format: { comments: false } } }),
      new CssMinimizerPlugin(),
    ],
  },
});
