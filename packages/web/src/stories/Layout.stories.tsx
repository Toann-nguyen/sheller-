import { ComponentMeta, ComponentStory } from '@storybook/react';

import { DefaultLayout } from 'web-components';
import { useStores } from 'web-store';

export default {
  title: 'Example/Layout',
  component: DefaultLayout,
  parameters: {
    reactContext: {
      useStores: useStores(),
    }
  },
} as ComponentMeta<typeof DefaultLayout>;


const Template: ComponentStory<typeof DefaultLayout> = (args) => <DefaultLayout />;
export const BaseLayout = Template.bind({});
BaseLayout.args = {

};
