import { ComponentMeta, ComponentStory } from '@storybook/react';

import { ItemChip } from 'web-components';

export default {
  title: 'Example/Components/ItemChip',
  component: ItemChip,
} as ComponentMeta<typeof ItemChip>;

const Template: ComponentStory<typeof ItemChip> = (args) => <ItemChip {...args} />;

export const Base = Template.bind({});
Base.args = {
  label: 'Tất cả',
  showIcon: true,
};

export const Round = Template.bind({});
Round.args = {
  label: 'Tất cả',
  round: true,
};
