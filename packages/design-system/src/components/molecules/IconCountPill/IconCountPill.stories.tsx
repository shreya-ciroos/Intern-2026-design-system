import type { Meta, StoryObj } from '@storybook/react';
import { Bell } from 'lucide-react';
import { IconCountPill } from './IconCountPill';

const meta = {
  title: 'Molecules/IconCountPill',
  component: IconCountPill,
  tags: ['autodocs'],
} satisfies Meta<typeof IconCountPill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { icon: <Bell className="h-3 w-3" />, count: 5 } };
export const Clickable: Story = {
  args: { icon: <Bell className="h-3 w-3" />, count: 12, onClick: () => {} },
};
export const Disabled: Story = {
  args: { icon: <Bell className="h-3 w-3" />, count: 0, disabled: true },
};
