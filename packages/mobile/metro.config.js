const path = require('path');

const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

const {
  resolver: { sourceExts, assetExts },
} = getDefaultConfig(__dirname);

const config = {
  transformer: {
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
    // babelTransformerPath: require.resolve('react-native-svg-transformer'),
  },
  projectRoot: path.resolve(__dirname, '.'),
  watchFolders: [
    path.resolve(__dirname + '/../core'),
    path.resolve(__dirname, '../../node_modules'),
    path.resolve(__dirname, '../../node_modules/core'),
    path.resolve(__dirname, '../../node_modules/core/src/stores'),
    path.resolve(__dirname, './src/based/common'),
    path.resolve(__dirname, './src/realm'),
    path.resolve(__dirname, './src/mobx-store'),
    path.resolve(__dirname, './src/based/assets'),
    path.resolve(__dirname, './src/components'),
    path.resolve(__dirname, '../../node_modules/core/src/based/assets'),
    path.resolve(__dirname, '../../node_modules/core/src/based/common'),
    path.resolve(__dirname, '../../node_modules/core/src/based/servers'),
    path.resolve(__dirname, '../../node_modules/core/src/based/services'),
    path.resolve(__dirname, '../../node_modules/core/src/based/context'),
    path.resolve(__dirname, '../../node_modules/core/src/models'),
    path.resolve(__dirname, '../../node_modules/core/src/modules'),

    path.resolve(__dirname, '../../node_modules/core/src/based/configs'),
    path.resolve(__dirname, '../../node_modules/react-vrm-ws-connector'),
    

  ],
  resolver: {
    // assetExts: assetExts.filter(ext => ext !== 'svg'),
    sourceExts: [...sourceExts, 'jsx', 'js', 'ts', 'tsx', 'cjs', 'json', 'd.ts', 'svg'],
    extraNodeModules: {
      'core-store': path.resolve(__dirname, '../../node_modules/core/src/stores'),
      "core-realm": path.resolve(__dirname, './src/realm'),
      'app-common': path.resolve(__dirname, './src/based/common'),
      'app-store': path.resolve(__dirname, './src/mobx-store'),
      'app-assets': path.resolve(__dirname, './src/based/assets'),
      'app-component': path.resolve(__dirname, './src/based/components'),
      'core-assets': path.resolve(__dirname, '../../node_modules/core/src/based/assets'),
      'core-common': path.resolve(__dirname, '../../node_modules/core/src/based/common'),
      'core-server': path.resolve(__dirname, '../../node_modules/core/src/based/servers'),
      'core-service': path.resolve(__dirname, '../../node_modules/core/src/based/services'),
      'core-context': path.resolve(__dirname, '../../node_modules/core/src/based/context'),
      'core-model': path.resolve(__dirname, '../../node_modules/core/src/models'),
      'core-modules': path.resolve(__dirname, '../../node_modules/core/src/modules'),
      'core-config': path.resolve(__dirname, '../../node_modules/core/src/based/configs'),
      'react-vrm-ws-connector': path.resolve(__dirname, '../../node_modules/react-vrm-ws-connector'),
    },
  },
};

module.exports = mergeConfig(defaultConfig, config);
