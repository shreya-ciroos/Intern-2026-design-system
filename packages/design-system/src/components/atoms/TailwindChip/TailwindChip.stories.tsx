import type { Meta, StoryObj } from '@storybook/react';
import { TailwindChip } from './TailwindChip';

/**
 * Chips are compact elements that represent a status, attribute, or tag.
 * Use them to label or categorize content inline. For primary actions, use a Button instead.
 */
const meta = {
  title: 'Atoms/TailwindChip',
  component: TailwindChip,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
      description: 'The chip label content.',
    },
    variant: {
      control: 'select',
      options: [
        'info', 'success', 'warning', 'alert', 'critical',
        'high', 'medium', 'low', 'tag', 'link',
        'auditagent', 'meltagent', 'rcaagent', 'k8sagent', 'awsagent',
        'gcpagent', 'loadbalanceragent', 'planner', 'orchestrator',
        'reporter', 'kgraphagent', 'metricagent',
      ],
      description: 'Visual style and icon of the chip. Semantic variants (info, success, etc.), severity (high/medium/low), and agent types.',
      table: { defaultValue: { summary: 'info' } },
    },
    size: {
      control: 'select',
      options: ['default', 'micro', 'xs', 'sm', 'lg'],
      description: 'Controls padding, text size, and icon size.',
      table: { defaultValue: { summary: 'default' } },
    },
    rounded: {
      control: 'select',
      options: ['full', 'xs', 'sm', 'md', 'lg', 'none'],
      description: 'Corner radius of the chip.',
      table: { defaultValue: { summary: 'full' } },
    },
    shouldShowIcon: {
      control: 'boolean',
      description: 'Show the leading icon for the variant.',
      table: { defaultValue: { summary: 'true' } },
    },
    truncate: {
      control: 'boolean',
      description: 'Truncate overflowing label text with an ellipsis.',
    },
    showTooltip: {
      control: 'boolean',
      description: 'Show a tooltip on hover (uses tooltipTitle, or the label if not set).',
    },
    tooltipTitle: {
      control: 'text',
      description: 'Tooltip content when showTooltip is true.',
    },
    onDelete: {
      description: 'When provided, renders a remove (X) button. Called when it is clicked.',
    },
  },
} satisfies Meta<typeof TailwindChip>;

export default meta;
type Story = StoryObj<typeof meta>;

const base = { children: 'Status' };
export const Info: Story = { args: { ...base, variant: 'info' } };
export const Warning: Story = { args: { ...base, variant: 'warning' } };
export const Success: Story = { args: { ...base, variant: 'success' } };
export const Critical: Story = { args: { ...base, variant: 'critical' } };
export const Deletable: Story = { args: { ...base, variant: 'tag', onDelete: () => {} } };