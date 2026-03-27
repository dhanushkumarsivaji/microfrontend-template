const path = require('path');
const { merge } = require('webpack-merge');
const { ModuleFederationPlugin } = require('@module-federation/enhanced');
const TerserPlugin = require('terser-webpack-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const CompressionPlugin = require('compression-webpack-plugin');
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
const dotenv = require('dotenv');
const common = require('./webpack.common');
const deps = require('../package.json').dependencies;

// Load env vars for production build
const NODE_ENV = process.env.NODE_ENV || 'production';
dotenv.config({ path: path.resolve(__dirname, `../.env.${NODE_ENV}`) });

const microAppDomain = process.env.REACT_APP_MICRO_APP_DOMAIN || '';

module.exports = merge(common, {
  mode: 'production',
  devtool: 'source-map',
  output: {
    path: path.resolve(__dirname, '../dist'),
    filename: '[name].[contenthash].js',
    publicPath: '/',
    clean: true,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'shell',
      filename: 'remoteEntry.js',

      remotes: {
        remoteApp: `remoteApp@${microAppDomain}/remote-app/remoteEntry.js`,
        // Add more remotes with their production URLs:
        // dashboard: `dashboard@${microAppDomain}/dashboard/remoteEntry.js`,
      },

      exposes: {
        './acquireToken': './src/utils/acquireToken',
        './ErrorBoundary': './src/components/ErrorBoundary',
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
    new CompressionPlugin({ algorithm: 'gzip' }),
    process.env.ANALYZE === 'true' && new BundleAnalyzerPlugin(),
  ].filter(Boolean),
  optimization: {
    minimizer: [
      new TerserPlugin({ terserOptions: { format: { comments: false } } }),
      new CssMinimizerPlugin(),
    ],
  },
});
