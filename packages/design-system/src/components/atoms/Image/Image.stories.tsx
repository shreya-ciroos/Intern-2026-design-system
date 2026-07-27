import type { Meta, StoryObj } from '@storybook/react';
import Image from './Image';

const meta = {
  title: 'Atoms/Image',
  component: Image,
  tags: ['autodocs'],
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { src: 'https://picsum.photos/seed/storybook/120/80', alt: 'Sample', className: 'h-20' },
};
export const Fallback: Story = {
  args: {
    src: 'https://invalid.invalid/missing.png',
    alt: 'Missing image',
    fallback: <span>Image unavailable</span>,
    containerClassName: 'h-20 w-32',
  },
};
