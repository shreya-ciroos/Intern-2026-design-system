import type { Meta, StoryObj } from '@storybook/react';
import { TailwindButton } from './TailwindButton';

const meta = {
  title: 'Atoms/TailwindButton',
  component: TailwindButton,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindButton>;

export default meta;
type Story = StoryObj<typeof meta>;

const label = 'Button';

export const Default: Story = { args: { children: label } };
export const Outline: Story = { args: { children: label, variant: 'outline' } };
export const Destructive: Story = { args: { children: label, variant: 'destructive' } };
export const Loading: Story = { args: { children: label, isLoading: true } };
export const Disabled: Story = { args: { children: label, disabled: true } };
