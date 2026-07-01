import { ComponentMeta, ComponentStory } from '@storybook/react';

import { DatePickerCustom } from 'web-components';

export default {
  title: 'Example/Components/DatePickerCustom',
  component: DatePickerCustom,
} as ComponentMeta<typeof DatePickerCustom>;

const Template: ComponentStory<typeof DatePickerCustom> = (args) => <DatePickerCustom {...args} />;

export const Base = Template.bind({});
Base.args = {
  format: 'DD/MM/YYYY',
};
