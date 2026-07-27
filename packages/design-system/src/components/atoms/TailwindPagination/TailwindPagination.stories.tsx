import type { Meta, StoryObj } from '@storybook/react';
import type { ComponentProps } from 'react';
import { useState } from 'react';
import { TailwindPagination } from './TailwindPagination';

const meta = {
  title: 'Atoms/TailwindPagination',
  component: TailwindPagination,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindPagination>;

export default meta;
type Story = StoryObj<typeof meta>;

const base = { currentPage: 2, totalPages: 10, onPageChange: () => {} };

const PaginationStory = (args: ComponentProps<typeof TailwindPagination>) => {
  const [currentPage, setCurrentPage] = useState(args.currentPage);

  return <TailwindPagination {...args} currentPage={currentPage} onPageChange={setCurrentPage} />;
};

export const Default: Story = {
  args: base,
  render: (args) => <PaginationStory key={String(args.currentPage)} {...args} />,
};
export const WithoutArrows: Story = {
  args: { ...base, showPreviousNext: false },
  render: (args) => <PaginationStory key={String(args.currentPage)} {...args} />,
};
