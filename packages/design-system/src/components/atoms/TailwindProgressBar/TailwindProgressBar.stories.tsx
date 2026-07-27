import type { Meta, StoryObj } from '@storybook/react';
import { TailwindProgressBar } from './TailwindProgressBar';

const meta = {
  title: 'Atoms/TailwindProgressBar',
  component: TailwindProgressBar,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

const base = { value: 60, showValue: true, label: 'Progress' };

export const Default: Story = { args: base };
export const Striped: Story = { args: { ...base, variant: 'striped' } };
export const Indeterminate: Story = { args: { indeterminate: true, label: 'Loading' } };
