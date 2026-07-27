import type { Meta, StoryObj } from '@storybook/react';
import {
  TailwindDialog,
  TailwindDialogTrigger,
  TailwindDialogContent,
  TailwindDialogHeader,
  TailwindDialogTitle,
  TailwindDialogDescription,
  TailwindDialogFooter,
} from './TailwindDialog';
import { TailwindButton } from '../TailwindButton/TailwindButton';

const meta = {
  title: 'Atoms/TailwindDialog',
  component: TailwindDialog,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <TailwindDialog>
      <TailwindDialogTrigger asChild>
        <TailwindButton variant="outline">Open dialog</TailwindButton>
      </TailwindDialogTrigger>
      <TailwindDialogContent>
        <TailwindDialogHeader>
          <TailwindDialogTitle>Confirm action</TailwindDialogTitle>
          <TailwindDialogDescription>This action cannot be undone.</TailwindDialogDescription>
        </TailwindDialogHeader>
        <TailwindDialogFooter>
          <TailwindButton>Confirm</TailwindButton>
        </TailwindDialogFooter>
      </TailwindDialogContent>
    </TailwindDialog>
  ),
};
