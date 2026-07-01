// module.exports = {
//   "stories": [
//     "../src/**/*.stories.mdx",
//     "../src/**/*.stories.@(js|jsx|ts|tsx)"
//   ],
//   "addons": [
//     "@storybook/addon-links",
//     "@storybook/addon-essentials",
//     "@storybook/addon-interactions",
//     "@storybook/preset-create-react-app"
//   ],
//   "framework": "@storybook/react",
//   "core": {
//     "builder": "@storybook/builder-webpack5"
//   },
//   webpackFinal: async (config, { configType }) => {
//     config.resolve.alias = {
//       ...config.resolve.alias,
//       'web-component': path.resolve(__dirname, './src/based/components'),
//     };

//     return config;
//   },
// }

// module.exports = {
//   "stories": [
//     "../src/**/*.stories.mdx",
//     "../src/**/*.stories.@(js|jsx|ts|tsx)"
//   ],
//   addons: ['@storybook/addon-links', '@storybook/addon-essentials'],
//   core: {
//     builder: '@storybook/builder-vite', // 👈 The builder enabled here.
//   },
//   typescript: {
//     check: false,
//     checkOptions: {},
//     reactDocgen: 'react-docgen-typescript',
//     reactDocgenTypescriptOptions: {
//       shouldExtractLiteralValuesFromEnum: true,
//       propFilter: (prop) => (prop.parent ? !/node_modules/.test(prop.parent.fileName) : true),
//     },
//   },
// };

const { mergeConfig } = require("vite")
const viteTsconfig = require('vite-tsconfig-paths');
const tsconfigPaths = viteTsconfig.default;
module.exports = {
  stories: ["../src/**/*.stories.mdx", "../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
  ],
  framework: "@storybook/react",
  features: {
    storyStoreV7: true,
  },
  core: {
    builder: '@storybook/builder-vite', // 👈 The builder enabled here.
  },
  async viteFinal(config) {
    // return mergeConfig(config, {
    //   ...config,
    //   define: {
    //     ...config.define,
    //     global: "window",
    //   },
    //   esbuild: {
    //     ...config.esbuild,
    //     jsxInject: `import React from 'react'`,
    //   },
    //   resolve: { alias: { ...config.resolve.alias, ...sourceRootAliases } },
    // });
    return mergeConfig(config, {
      plugins: [tsconfigPaths()],
      define: {
        ...config.define,
        global: "window",
      },
      // esbuild: {
      //   ...config.esbuild,
      //   jsxInject: `import React from 'react'`,
      // },
    })
  },
}
