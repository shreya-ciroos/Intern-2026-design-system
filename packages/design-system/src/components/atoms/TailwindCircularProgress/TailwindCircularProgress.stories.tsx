import type { Meta, StoryObj } from '@storybook/react';
import { TailwindCircularProgress } from './TailwindCircularProgress';

const meta = {
  title: 'Atoms/TailwindCircularProgress',
  component: TailwindCircularProgress,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindCircularProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { size: 'md', color: 'primary' } };
export const Success: Story = { args: { size: 'lg', color: 'success' } };
export const Warning: Story = { args: { size: 'sm', color: 'warning' } };
