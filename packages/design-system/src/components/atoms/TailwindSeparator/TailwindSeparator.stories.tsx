import type { Meta, StoryObj } from '@storybook/react';
import { TailwindSeparator } from './TailwindSeparator';

const meta = {
  title: 'Atoms/TailwindSeparator',
  component: TailwindSeparator,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindSeparator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = { args: { orientation: 'horizontal' } };
export const Vertical: Story = {
  render: () => (
    <div className="flex h-8 items-center gap-2">
      <span>Left</span>
      <TailwindSeparator orientation="vertical" className="h-6" />
      <span>Right</span>
    </div>
  ),
};
