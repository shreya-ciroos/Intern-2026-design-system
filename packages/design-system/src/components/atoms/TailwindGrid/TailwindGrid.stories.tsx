import type { Meta, StoryObj } from '@storybook/react';
import { TailwindGrid } from './TailwindGrid';
import { Text } from '../Text/Text';

const meta = {
  title: 'Atoms/TailwindGrid',
  component: TailwindGrid,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

const cell = (label: string, key: string) => (
  <div key={key} className="rounded border border-[var(--color-border-border)] p-2">
    <Text variant="small">{label}</Text>
  </div>
);

export const ThreeColumn: Story = {
  args: {
    cols: 3,
    gap: 4,
    children: [cell('A', 'a'), cell('B', 'b'), cell('C', 'c')],
  },
};

export const TwoColumn: Story = {
  args: {
    cols: 2,
    gap: 2,
    children: [cell('Left', 'left'), cell('Right', 'right')],
  },
};
