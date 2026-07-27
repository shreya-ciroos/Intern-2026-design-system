import type { Meta, StoryObj } from '@storybook/react';
import { TailwindAvatar } from './TailwindAvatar';

const meta = {
  title: 'Atoms/TailwindAvatar',
  component: TailwindAvatar,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindAvatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithImage: Story = {
  args: { src: 'https://i.pravatar.cc/80?img=12', alt: 'User avatar' },
};
export const Fallback: Story = { args: { fallback: 'AB' } };
export const Large: Story = { args: { fallback: 'LG', size: 'lg' } };
