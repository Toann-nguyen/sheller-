import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ButtonBase } from 'web-components';

export default {
  title: 'Example/Components/ButtonBase',
  component: ButtonBase,
} as ComponentMeta<typeof ButtonBase>;

const Template: ComponentStory<typeof ButtonBase> = (args) => <ButtonBase {...args} />;

export const Base = Template.bind({});
Base.args = {
  label: 'ButtonBase',
  template: 'ActionBase',
};
