import type { Meta, StoryObj } from '@storybook/react';
import { TailwindSkeleton } from './TailwindSkeleton';

const meta = {
  title: 'Atoms/TailwindSkeleton',
  component: TailwindSkeleton,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindSkeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text: Story = { args: { className: 'h-4 w-48' } };
export const Avatar: Story = { args: { className: 'h-10 w-10 rounded-full' } };
export const Card: Story = { args: { className: 'h-24 w-full rounded-md' } };
