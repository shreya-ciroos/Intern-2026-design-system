import type { Meta, StoryObj } from '@storybook/react';
import { TailwindLabel } from './TailwindLabel';

const meta = {
  title: 'Atoms/TailwindLabel',
  component: TailwindLabel,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindLabel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: 'Email address', htmlFor: 'email' } };
