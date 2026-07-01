import { ComponentMeta, ComponentStory } from '@storybook/react';
import { BreadCrumb } from './Breadcrumb';

export default {
  title: 'Example/BreadCrumb',
  component: BreadCrumb,
} as ComponentMeta<typeof BreadCrumb>;

const Template: ComponentStory<typeof BreadCrumb> = (args) => <BreadCrumb {...args} />;

export const Base = Template.bind({});
Base.args = {
  
};
