import * as jest from "jest-mock";
window.jest = jest;

export const parameters = {
  actions: { argTypesRegex: "^on[A-Z].*" },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
};

import 'antd/dist/reset.css';
import 'tailwindcss/tailwind.css';
import '../src/based/styles/date-ranger.css';

