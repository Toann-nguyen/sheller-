import { ComponentMeta, ComponentStory } from '@storybook/react';
import { InputEditing } from 'web-components';


export default {
  title: 'Example/Components/InputEditing',
  component: InputEditing,
} as ComponentMeta<typeof InputEditing>;

const Template: ComponentStory<typeof InputEditing> = (args) => <InputEditing {...args} />;
export const Base = Template.bind({});
Base.args = {
  autoFocus: true,
  placeholder:'Nhập dữ liệu',
};
