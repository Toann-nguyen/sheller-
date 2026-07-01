import { ComponentMeta, ComponentStory } from '@storybook/react';

import { LeftMenu } from 'web-components';

export default {
  title: 'Example/LeftMenu',
  component: LeftMenu,
} as ComponentMeta<typeof LeftMenu>;

const Template: ComponentStory<typeof LeftMenu> = (args) => <LeftMenu />;

export const Base = Template.bind({});
Base.args = {

};
