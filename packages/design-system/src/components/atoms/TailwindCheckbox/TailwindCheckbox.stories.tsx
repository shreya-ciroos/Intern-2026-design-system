import type { Meta, StoryObj } from '@storybook/react';
import type { ComponentProps } from 'react';
import { useState } from 'react';
import { TailwindCheckbox } from './TailwindCheckbox';

const meta = {
  title: 'Atoms/TailwindCheckbox',
  component: TailwindCheckbox,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindCheckbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: 'Accept terms' } };
const CheckedStory = (args: ComponentProps<typeof TailwindCheckbox>) => {
  const [checked, setChecked] = useState(args.checked);

  return <TailwindCheckbox {...args} checked={checked} onCheckedChange={setChecked} />;
};

export const Checked: Story = {
  args: { label: 'Subscribed', checked: true },
  render: (args) => <CheckedStory key={String(args.checked)} {...args} />,
};

const IndeterminateStory = (args: ComponentProps<typeof TailwindCheckbox>) => {
  const [checked, setChecked] = useState(args.checked);

  return <TailwindCheckbox {...args} checked={checked} onCheckedChange={setChecked} />;
};

export const Indeterminate: Story = {
  args: { label: 'Partial selection', checked: 'indeterminate' },
  render: (args) => <IndeterminateStory key={String(args.checked)} {...args} />,
};
export const Disabled: Story = { args: { label: 'Disabled', disabled: true } };

export const CheckedDisabled: Story = {
  args: { label: 'Checked and disabled', checked: true, disabled: true },
};