import type { Meta, StoryObj } from '@storybook/react';
import { TailwindBreadcrumb } from './Breadcrumb';

const meta = {
  title: 'Atoms/TailwindBreadcrumb',
  component: TailwindBreadcrumb,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindBreadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { label: 'Home', path: '/' },
  { label: 'Settings', path: '/settings' },
  { label: 'Integrations', path: '/settings/integrations' },
];

export const Default: Story = { args: { items } };
export const Small: Story = { args: { items, size: 'small' } };
