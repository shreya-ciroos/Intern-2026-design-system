import type { Meta, StoryObj } from '@storybook/react';
import type { ComponentProps } from 'react';
import { useState } from 'react';
import { TailwindCombobox } from './TailwindCombobox';

const meta = {
  title: 'Atoms/TailwindCombobox',
  component: TailwindCombobox,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindCombobox>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { value: 'k8s', label: 'Kubernetes' },
  { value: 'aws', label: 'AWS' },
  { value: 'gcp', label: 'GCP' },
];

const SingleComboboxStory = (args: ComponentProps<typeof TailwindCombobox>) => {
  const [value, setValue] = useState(args.value);

  return (
    <TailwindCombobox
      {...args}
      value={value}
      onValueChange={(nextValue) => {
        if (typeof nextValue === 'string') setValue(nextValue);
      }}
    />
  );
};

const MultipleComboboxStory = (args: ComponentProps<typeof TailwindCombobox>) => {
  const [value, setValue] = useState(args.value);

  return (
    <TailwindCombobox
      {...args}
      value={value}
      onValueChange={(nextValue) => {
        if (Array.isArray(nextValue)) setValue(nextValue);
      }}
    />
  );
};

export const Default: Story = {
  args: { options, value: '', placeholder: 'Select agent', onValueChange: () => {} },
  render: (args) => <SingleComboboxStory key={JSON.stringify(args.value)} {...args} />,
};
export const Multiple: Story = {
  args: {
    options,
    value: [],
    multiple: true,
    placeholder: 'Select agents',
    onValueChange: () => {},
  },
  render: (args) => <MultipleComboboxStory key={JSON.stringify(args.value)} {...args} />,
};
