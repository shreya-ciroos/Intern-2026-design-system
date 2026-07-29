import type { Meta, StoryObj } from '@storybook/react';
import { TailwindProgressBar } from './TailwindProgressBar';

/**
 * A horizontal progress bar showing completion from 0–100%, with optional
 * label, value display, striped styling, and an indeterminate loading state.
 */
const meta = {
  title: 'Atoms/TailwindProgressBar',
  component: TailwindProgressBar,
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100 },
      description: 'The progress value (0–100).',
    },
    max: {
      control: 'number',
      description: 'Maximum value for the progress bar.',
      table: { defaultValue: { summary: '100' } },
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Height of the bar.',
      table: { defaultValue: { summary: 'md' } },
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'info'],
      description: 'Color of the filled portion.',
      table: { defaultValue: { summary: 'primary' } },
    },
    variant: {
      control: 'select',
      options: ['default', 'striped', 'animated'],
      description: 'Fill style — solid, striped, or animated stripes.',
      table: { defaultValue: { summary: 'default' } },
    },
    showValue: {
      control: 'boolean',
      description: 'Show the percentage text above the bar.',
    },
    label: {
      control: 'text',
      description: 'Accessible label shown above the bar.',
    },
    indeterminate: {
      control: 'boolean',
      description: 'Loading state with an animated indefinite fill (ignores value).',
    },
  },
} satisfies Meta<typeof TailwindProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

const base = { value: 60, showValue: true, label: 'Progress' };

export const Default: Story = { args: base };
export const Striped: Story = { args: { ...base, variant: 'striped' } };
export const Indeterminate: Story = { args: { indeterminate: true, label: 'Loading' } };