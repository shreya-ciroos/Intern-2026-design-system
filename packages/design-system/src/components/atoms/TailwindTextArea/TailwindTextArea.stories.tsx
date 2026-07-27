import type { Meta, StoryObj } from '@storybook/react';
import { TailwindTextArea } from './TailwindTextArea';

const meta = {
  title: 'Atoms/TailwindTextArea',
  component: TailwindTextArea,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindTextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { placeholderText: 'Enter notes' } };
export const Disabled: Story = { args: { placeholderText: 'Disabled', disabled: true } };
