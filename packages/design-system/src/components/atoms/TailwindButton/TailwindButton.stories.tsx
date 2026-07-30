import type { Meta, StoryObj } from '@storybook/react';
import { TailwindButton } from './TailwindButton';

/**
 * The primary button component. Supports multiple visual variants and sizes.
 * Use size to fit the button to its context (e.g. xs in a dense toolbar, lg for
 * a primary page action).
 */
const meta = {
  title: 'Atoms/TailwindButton',
  component: TailwindButton,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'The button label / content.',
    },
    variant: {
      control: 'select',
      options: [
        'default', 'destructive', 'outline', 'secondary',
        'ghost', 'ghost-active', 'ghost-outlined', 'link',
      ],
      description: 'Visual style of the button.',
      table: { defaultValue: { summary: 'default' } },
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'default', 'lg', 'icon'],
      description: 'Size of the button.',
      table: { defaultValue: { summary: 'default' } },
    },
    isLoading: {
      control: 'boolean',
      description: 'Shows a loading spinner and disables the button.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the button.',
    },
    asChild: {
      control: 'boolean',
      description: 'Render as a child component (e.g. a link) instead of a <button>.',
    },
  },
} satisfies Meta<typeof TailwindButton>;

export default meta;
type Story = StoryObj<typeof meta>;

const label = 'Button';

export const Default: Story = { args: { children: label } };
export const Outline: Story = { args: { children: label, variant: 'outline' } };
export const Destructive: Story = { args: { children: label, variant: 'destructive' } };
export const Loading: Story = { args: { children: label, isLoading: true } };
export const Disabled: Story = { args: { children: label, disabled: true } };

/** Every size shown together, so they can be compared side by side. */
export const AllSizes: Story = {
  args: { children: label },
  render: (args) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      {(['xs', 'sm', 'default', 'lg'] as const).map((size) => (
        <div key={size} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <TailwindButton {...args} size={size} />
          <code style={{ fontSize: 11, fontFamily: 'monospace', color: 'var(--color-text-secondary)' }}>
            {size}
          </code>
        </div>
      ))}
    </div>
  ),
};

/** Every visual variant shown together. */
export const AllVariants: Story = {
  args: { children: label },
  render: (args) => (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
      {(
        ['default', 'destructive', 'outline', 'secondary', 'ghost', 'ghost-active', 'ghost-outlined', 'link'] as const
      ).map((variant) => (
        <div key={variant} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <TailwindButton {...args} variant={variant} />
          <code style={{ fontSize: 11, fontFamily: 'monospace', color: 'var(--color-text-secondary)' }}>
            {variant}
          </code>
        </div>
      ))}
    </div>
  ),
};