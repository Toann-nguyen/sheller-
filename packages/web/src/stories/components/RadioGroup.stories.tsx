import { ComponentMeta, ComponentStory } from '@storybook/react';
import { RadioGroup } from 'web-components';


export default {
  title: 'Example/Components/RadioGroup',
  component: RadioGroup,
} as ComponentMeta<typeof RadioGroup>;

const Template: ComponentStory<typeof RadioGroup> = (args) => <RadioGroup {...args} />
export const Base = Template.bind({});
Base.args = {
  value: "1",
  data: [{ value: "1", label: 'item 1' },
  { value: "2", label: 'item 2' }
  ]
};

export const RadioIcon = Template.bind({});
RadioIcon.args = {
  value: "1",
  data: [{ value: "1", label: 'item 1', icon: 'icon-global' },
  { value: "2", label: 'item 2', icon: 'icon-global' }
  ]
};

export const RadioPrimary = Template.bind({});
RadioPrimary.args = {
  data: [{ value: "1", label: 'item 1', icon: 'icon-global' },
  { value: "2", label: 'item 2', icon: 'icon-global' }
  ],
  primary: true,
  value: "1",
};