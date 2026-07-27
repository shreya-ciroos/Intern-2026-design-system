import type { Meta, StoryObj } from '@storybook/react';
import { StatusCountPills } from './StatusCountPills';

const meta = {
  title: 'Molecules/StatusCountPills',
  component: StatusCountPills,
  tags: ['autodocs'],
} satisfies Meta<typeof StatusCountPills>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { id: 'queued', label: 'Queued', count: 4, tone: 'queued' as const },
  { id: 'warning', label: 'Warning', count: 2, tone: 'warning' as const },
  { id: 'success', label: 'Resolved', count: 12, tone: 'success' as const },
];

export const Default: Story = { args: { items } };
export const Clickable: Story = { args: { items, onItemClick: () => {} } };
