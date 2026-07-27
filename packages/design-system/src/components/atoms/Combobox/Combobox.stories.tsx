import type { Meta, StoryObj } from '@storybook/react';
import { Combobox } from './Combobox';

const meta = {
  title: 'Atoms/Combobox',
  component: Combobox,
  tags: ['autodocs'],
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta' },
  { value: 'c', label: 'Gamma' },
];

export const Default: Story = {
  args: { items, placeholder: 'Select option', onValueChange: () => {} },
};
export const Multiple: Story = {
  args: { items, multiple: true, placeholder: 'Select options', onValueChange: () => {} },
};
