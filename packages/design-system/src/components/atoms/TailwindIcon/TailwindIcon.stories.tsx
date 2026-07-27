import type { Meta, StoryObj } from '@storybook/react';
import { TailwindIcon } from './TailwindIcon';

const meta = {
  title: 'Atoms/TailwindIcon',
  component: TailwindIcon,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { name: 'Settings', size: 'md' } };
export const Small: Story = { args: { name: 'Bell', size: 'sm' } };
export const Large: Story = { args: { name: 'User', size: 'lg' } };
