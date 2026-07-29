import type { Meta, StoryObj } from '@storybook/react';
import { TailwindDeleteButton } from './TailwindDeleteButton';

/**
 * A destructive Delete button. Built on top of TailwindButton's destructive
 * variant with a trash icon — reuses existing button styling, doesn't change it.
 */
const meta = {
  title: 'Atoms/TailwindDeleteButton',
  component: TailwindDeleteButton,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'The button label.',
      table: { defaultValue: { summary: 'Delete' } },
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'default', 'lg'],
      description: 'Button size (from TailwindButton).',
      table: { defaultValue: { summary: 'default' } },
    },
    hideIcon: {
      control: 'boolean',
      description: 'Hide the trash icon and show only the label.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disable the button.',
    },
    isLoading: {
      control: 'boolean',
      description: 'Show a loading spinner (from TailwindButton).',
    },
  },
} satisfies Meta<typeof TailwindDeleteButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutIcon: Story = { args: { hideIcon: true } };

export const Disabled: Story = { args: { disabled: true } };

/** All sizes shown together. */
export const AllSizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      {(['xs', 'sm', 'default', 'lg'] as const).map((size) => (
        <TailwindDeleteButton key={size} {...args} size={size} />
      ))}
    </div>
  ),
};