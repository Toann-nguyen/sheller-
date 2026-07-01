import { ComponentMeta, ComponentStory } from '@storybook/react';

import { IconBase } from 'web-components';
export default {
  title: 'Example/Components/IconBase',
  component: IconBase,
} as ComponentMeta<typeof IconBase>;

const Template: ComponentStory<typeof IconBase> = (args) => <IconBase {...args} />;

export const Icon = Template.bind({});
Icon.args = {
  icon: 'search-outline',
  size: 20,
  color: '#555555'
};

