import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-webpack5';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const matchesCssTest = (test: unknown): boolean => {
  if (test instanceof RegExp) return test.test('.css');
  if (Array.isArray(test)) return test.some(matchesCssTest);
  if (typeof test === 'string') return test.includes('.css');
  return false;
};
const getRuleTest = (rule: unknown): unknown =>
  typeof rule === 'object' && rule !== null && 'test' in rule ? rule.test : undefined;

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-webpack5',
    options: {},
  },
  docs: {
    autodocs: true,
  },
  webpackFinal: async (webpackConfig) => {
    webpackConfig.resolve = webpackConfig.resolve ?? {};
    webpackConfig.resolve.alias = {
      ...webpackConfig.resolve.alias,
      '@': path.resolve(dirname, '../src'),
    };
    const cssRule = webpackConfig.module?.rules?.find((rule) => matchesCssTest(getRuleTest(rule)));
    if (!cssRule || !Array.isArray(cssRule.use)) {
      throw new Error('Storybook CSS rule missing; cannot attach postcss-loader');
    }
    cssRule.use.push({
      loader: 'postcss-loader',
      options: {
        postcssOptions: {
          config: path.resolve(dirname, '../postcss.config.js'),
        },
      },
    });
    return webpackConfig;
  },
};

export default config;
