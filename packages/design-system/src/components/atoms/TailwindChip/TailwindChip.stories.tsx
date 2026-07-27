import type { Meta, StoryObj } from '@storybook/react';
import { TailwindChip } from './TailwindChip';

const meta = {
  title: 'Atoms/TailwindChip',
  component: TailwindChip,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindChip>;

export default meta;
type Story = StoryObj<typeof meta>;

const base = { children: 'Status' };

export const Info: Story = { args: { ...base, variant: 'info' } };
export const Warning: Story = { args: { ...base, variant: 'warning' } };
export const Success: Story = { args: { ...base, variant: 'success' } };
export const Critical: Story = { args: { ...base, variant: 'critical' } };
export const Deletable: Story = { args: { ...base, variant: 'tag', onDelete: () => {} } };
