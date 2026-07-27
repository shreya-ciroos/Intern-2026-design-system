import type { Meta, StoryObj } from '@storybook/react';
import { Divider } from './Divider';

const meta = {
  title: 'Atoms/Divider',
  component: Divider,
  tags: ['autodocs'],
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { color: 'border' } };
export const Accent: Story = { args: { color: 'accent' } };
export const Vertical: Story = {
  render: () => (
    <div className="flex h-8 items-center gap-2">
      <span>One</span>
      <Divider orientation="vertical" />
      <span>Two</span>
    </div>
  ),
};
