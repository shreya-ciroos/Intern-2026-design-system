import type { Meta, StoryObj } from '@storybook/react';
import { TailwindInput } from './TailwindInput';

const meta = {
  title: 'Atoms/TailwindInput',
  component: TailwindInput,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { placeholderText: 'Enter value' } };
export const Error: Story = { args: { placeholderText: 'Invalid input', error: true } };
export const Disabled: Story = { args: { placeholderText: 'Disabled', disabled: true } };
