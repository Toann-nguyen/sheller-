import { ComponentMeta, ComponentStory } from '@storybook/react';
import { InputBox } from 'web-components';


export default {
  title: 'Example/Components/InputBox',
  component: InputBox,
} as ComponentMeta<typeof InputBox>;

const Template: ComponentStory<typeof InputBox> = (args) => <InputBox {...args} />;
export const Base = Template.bind({});
Base.args = {
  placeholder:'Nhập...'
};
