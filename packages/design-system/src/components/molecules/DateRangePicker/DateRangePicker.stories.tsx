import type { Meta, StoryObj } from '@storybook/react';
import { DateRangePicker } from './DateRangePicker';

const meta = {
  title: 'Molecules/DateRangePicker',
  component: DateRangePicker,
  tags: ['autodocs'],
} satisfies Meta<typeof DateRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

const range = {
  from: new Date('2026-01-01'),
  to: new Date('2026-01-15'),
};

export const Default: Story = { args: { placeholder: 'Pick a date range' } };
export const WithValue: Story = { args: { value: range, onSelect: () => {} } };
export const WithConfirm: Story = {
  args: { value: range, showConfirmButton: true, confirmText: 'Apply', onSelect: () => {} },
};
