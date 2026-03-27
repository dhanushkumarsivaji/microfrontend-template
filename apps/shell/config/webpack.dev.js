const path = require('path');
const { merge } = require('webpack-merge');
const { ModuleFederationPlugin } = require('@module-federation/enhanced');
const ReactRefreshWebpackPlugin = require('@pmmmwh/react-refresh-webpack-plugin');
const Dotenv = require('dotenv-webpack');
const common = require('./webpack.common');
const deps = require('../package.json').dependencies;

const NODE_ENV = process.env.NODE_ENV || 'local';
const muiVersion = require('@mui/material/package.json').version;

module.exports = merge(common, {
  mode: 'development',
  devtool: 'eval-source-map',
  output: {
    publicPath: 'http://localhost:3000/',
  },
  devServer: {
    port: 3000,
    hot: true,
    liveReload: false,
    historyApiFallback: true,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
      'Access-Control-Allow-Headers': 'X-Requested-With, Content-Type, Authorization',
    },
  },
  plugins: [
    new Dotenv({
      path: path.resolve(__dirname, `../.env.${NODE_ENV}`),
      safe: false,
      systemvars: false,
    }),
    new ModuleFederationPlugin({
      name: 'shell',
      filename: 'remoteEntry.js',

      // ── Remotes: micro-apps loaded at runtime ──
      remotes: {
        remoteApp: 'remoteApp@http://localhost:3001/remoteEntry.js',
        // Add more remotes here:
        // dashboard: 'dashboard@http://localhost:3002/remoteEntry.js',
      },

      // ── Exposes: modules shared FROM shell TO remotes ──
      exposes: {
        './acquireToken': './src/utils/acquireToken',
        './ErrorBoundary': './src/components/ErrorBoundary',
      },

      // ── Shared: deduplicated at runtime (react-router-dom excluded — each app
      //    needs its own instance to avoid "Router inside Router" conflicts) ──
      shared: {
        ...Object.fromEntries(
          Object.entries(deps)
            .filter(([key]) => key !== 'react-router-dom')
            .map(([key, version]) => [key, { requiredVersion: version }]),
        ),
        react: { singleton: true, requiredVersion: deps.react },
        'react-dom': { singleton: true, requiredVersion: deps['react-dom'] },
        '@mui/material': { requiredVersion: deps['@mui/material'], version: muiVersion },
      },
    }),
    new ReactRefreshWebpackPlugin(),
  ],
});
