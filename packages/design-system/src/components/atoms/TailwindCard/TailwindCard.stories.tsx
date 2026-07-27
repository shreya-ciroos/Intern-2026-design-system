import type { Meta, StoryObj } from '@storybook/react';
import {
  TailwindCard,
  TailwindCardHeader,
  TailwindCardTitle,
  TailwindCardDescription,
  TailwindCardContent,
  TailwindCardFooter,
} from './TailwindCard';
import { TailwindButton } from '../TailwindButton/TailwindButton';

const meta = {
  title: 'Atoms/TailwindCard',
  component: TailwindCard,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <TailwindCard className="w-[360px]">
      <TailwindCardHeader>
        <TailwindCardTitle>Card title</TailwindCardTitle>
        <TailwindCardDescription>Short supporting description.</TailwindCardDescription>
      </TailwindCardHeader>
      <TailwindCardContent>Card body content.</TailwindCardContent>
      <TailwindCardFooter>
        <TailwindButton size="sm">Action</TailwindButton>
      </TailwindCardFooter>
    </TailwindCard>
  ),
};
