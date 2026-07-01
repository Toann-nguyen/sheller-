import { ComponentMeta, ComponentStory } from '@storybook/react';

import { DatePickerAnt } from 'web-components';

export default {
  title: 'Example/Components/DatePickerAnt',
  component: DatePickerAnt,
} as ComponentMeta<typeof DatePickerAnt>;

const Template: ComponentStory<typeof DatePickerAnt> = (args) => <DatePickerAnt {...args} />;

export const Base = Template.bind({});
Base.args = {
  format:'DD/MM/YYYY'
};
