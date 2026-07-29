import type { Meta, StoryObj } from '@storybook/react';
import { TailwindCircularProgress } from './TailwindCircularProgress';

/**
 * A circular (spinner-style) progress indicator with size and semantic color options.
 */
const meta = {
  title: 'Atoms/TailwindCircularProgress',
  component: TailwindCircularProgress,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Diameter of the circular indicator.',
      table: { defaultValue: { summary: 'md' } },
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'info'],
      description: 'Color of the indicator. Success/warning/error/info map to the status tokens.',
      table: { defaultValue: { summary: 'primary' } },
    },
  },
} satisfies Meta<typeof TailwindCircularProgress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { size: 'md', color: 'primary' } };
export const Success: Story = { args: { size: 'lg', color: 'success' } };
export const Warning: Story = { args: { size: 'sm', color: 'warning' } };