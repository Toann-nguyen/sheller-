import { ComponentMeta, ComponentStory } from '@storybook/react';
import { CheckBox } from 'web-components';


export default {
  title: 'Example/Components/CheckBox',
  component: CheckBox,
} as ComponentMeta<typeof CheckBox>;

const Template: ComponentStory<typeof CheckBox> = (args) => <CheckBox {...args} />;
export const Base = Template.bind({});
Base.args = {
  label: 'Mặc định',
  checked: true,
};

export const Primary = Template.bind({});
Primary.args = {
  label: 'Mặc định',
  primary: true,
  checked: true,
};
