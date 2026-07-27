import type { Meta, StoryObj } from '@storybook/react';
import { CollapsibleContainer } from './CollapsibleContainer';
import { Text } from '../Text/Text';

const meta = {
  title: 'Atoms/CollapsibleContainer',
  component: CollapsibleContainer,
  tags: ['autodocs'],
} satisfies Meta<typeof CollapsibleContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Open: Story = {
  args: { open: true, children: <Text>Collapsible content block.</Text> },
};
export const Closed: Story = {
  args: { open: false, children: <Text>Collapsible content block.</Text> },
};
