import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ButtonSquare } from 'web-components';

export default {
  title: 'Example/Components/ButtonSquare',
  component: ButtonSquare,
} as ComponentMeta<typeof ButtonSquare>;

const Template: ComponentStory<typeof ButtonSquare> = (args) => <ButtonSquare {...args} />;

export const Base = Template.bind({});
Base.args = {
  children: '01'
};
