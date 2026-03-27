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
    publicPath: 'http://localhost:3001/',
  },
  devServer: {
    port: 3001,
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
      name: 'remoteApp',
      filename: 'remoteEntry.js',

      // ── Remotes: import from the shell ──
      remotes: {
        shell: 'shell@http://localhost:3000/remoteEntry.js',
      },

      // ── Exposes: the mount function for the shell to load ──
      exposes: {
        './App': './src/bootstrap',
      },

      // ── Shared: react/react-dom are singletons, react-router-dom is excluded
      //    so the remote gets its own instance with isolated router context ──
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
