import type { Meta, StoryObj } from '@storybook/react';
import { TailwindPopover } from './TailwindPopover';
import { TailwindButton } from '../TailwindButton/TailwindButton';
import { Text } from '../Text/Text';

const meta = {
  title: 'Atoms/TailwindPopover',
  component: TailwindPopover,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindPopover>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    trigger: <TailwindButton variant="outline">Open popover</TailwindButton>,
    children: <Text>Popover content with supporting text.</Text>,
  },
  render: (args) => <TailwindPopover {...args} />,
};
