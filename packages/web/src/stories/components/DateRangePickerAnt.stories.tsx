import { ComponentMeta, ComponentStory } from '@storybook/react';

import { DateRangePickerAnt } from 'web-components';

export default {
  title: 'Example/Components/DateRangePickerAnt',
  component: DateRangePickerAnt,
} as ComponentMeta<typeof DateRangePickerAnt>;

const Template: ComponentStory<typeof DateRangePickerAnt> = (args) => <DateRangePickerAnt {...args} />;

export const Base = Template.bind({});
Base.args = {
  format: 'DD/MM/YYYY'
};
