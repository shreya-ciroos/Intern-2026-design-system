import type { Meta, StoryObj } from '@storybook/react';
import type { ComponentProps } from 'react';
import { useState } from 'react';
import { TailwindDropdown } from './TailwindSelect';

const meta = {
  title: 'Atoms/TailwindSelect',
  component: TailwindDropdown,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindDropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { value: 'open', label: 'Open' },
  { value: 'closed', label: 'Closed' },
  { value: 'pending', label: 'Pending' },
];

const base = {
  label: 'Status',
  value: 'open',
  options,
  onChange: () => {},
};

const SelectStory = (args: ComponentProps<typeof TailwindDropdown>) => {
  const [value, setValue] = useState(args.value);

  return (
    <TailwindDropdown {...args} value={value} onChange={(event) => setValue(event.target.value)} />
  );
};

export const Default: Story = {
  args: base,
  render: (args) => <SelectStory key={String(args.value)} {...args} />,
};
export const Small: Story = {
  args: { ...base, size: 'small' },
  render: (args) => <SelectStory key={String(args.value)} {...args} />,
};
export const Disabled: Story = {
  args: { ...base, disabled: true },
  render: (args) => <SelectStory key={String(args.value)} {...args} />,
};

export const SelectedDisabled: Story = {
  args: { ...base, value: 'closed', disabled: true },
  render: (args) => <SelectStory key={String(args.value)} {...args} />,
};

const searchableOptions = [
  { value: 'alert-severity', label: 'Alert Severity' },
  { value: 'alert-status', label: 'Alert Status' },
  { value: 'alert-source', label: 'Alert Source' },
  { value: 'alert-source-type', label: 'Alert Source Type' },
  { value: 'cloud-account', label: 'Cloud Account' },
  { value: 'cluster', label: 'Cluster' },
  { value: 'investigation-status', label: 'Investigation Status' },
];

export const WithSearch: Story = {
  args: {
    label: 'Filter by',
    value: 'alert-severity',
    options: searchableOptions,
    searchable: true,
    searchPlaceholder: 'Type to search or filter',
    onChange: () => {},
  },
  render: (args) => <SelectStory key={String(args.value)} {...args} />,
};

