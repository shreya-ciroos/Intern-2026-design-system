import type { Meta, StoryObj } from '@storybook/react';
import { Text } from './Text';

const meta = {
  title: 'Atoms/Text',
  component: Text,
  tags: ['autodocs'],
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

const sample = (variant: NonNullable<Story['args']>['variant'], children: string) => ({
  variant,
  children,
});

export const Heading1: Story = { args: sample('h1', 'Heading 1') };
export const Heading2: Story = { args: sample('h2', 'Heading 2') };
export const Heading3: Story = { args: sample('h3', 'Heading 3') };
export const Heading4: Story = { args: sample('h4', 'Heading 4') };
export const Body: Story = { args: sample('small', 'Body text') };
