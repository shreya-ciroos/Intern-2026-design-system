import type { Meta, StoryObj } from '@storybook/react';
import type { ComponentProps } from 'react';
import { useState } from 'react';
import { TailwindSwitch } from './TailwindSwitch';

const meta = {
  title: 'Atoms/TailwindSwitch',
  component: TailwindSwitch,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: 'Enable alerts' } };
const CheckedStory = (args: ComponentProps<typeof TailwindSwitch>) => {
  const [checked, setChecked] = useState(args.checked);

  return <TailwindSwitch {...args} checked={checked} onCheckedChange={setChecked} />;
};

export const Checked: Story = {
  args: { label: 'Enabled', checked: true },
  render: (args) => <CheckedStory key={String(args.checked)} {...args} />,
};
export const Disabled: Story = { args: { label: 'Disabled', disabled: true } };
