import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ButtonIcon } from 'web-components';

export default {
  title: 'Example/Components/ButtonIcon',
  component: ButtonIcon,
} as ComponentMeta<typeof ButtonIcon>;

const Template: ComponentStory<typeof ButtonIcon> = (args) => <ButtonIcon {...args} />;

export const Base = Template.bind({});
Base.args = {
  icon: 'search',
  template: 'ActionBase',
};
