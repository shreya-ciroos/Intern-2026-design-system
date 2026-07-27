import type { Meta, StoryObj } from '@storybook/react';
import { TailwindTooltip } from './TailwindTooltip';
import { TailwindButton } from '../TailwindButton/TailwindButton';

const meta = {
  title: 'Atoms/TailwindTooltip',
  component: TailwindTooltip,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindTooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Helpful tooltip text',
    children: <TailwindButton variant="outline">Hover me</TailwindButton>,
  },
  render: (args) => <TailwindTooltip {...args} />,
};
