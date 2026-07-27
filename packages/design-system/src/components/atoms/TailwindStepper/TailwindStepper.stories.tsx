import type { Meta, StoryObj } from '@storybook/react';
import { TailwindStepper } from './TailwindStepper';

const meta = {
  title: 'Atoms/TailwindStepper',
  component: TailwindStepper,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindStepper>;

export default meta;
type Story = StoryObj<typeof meta>;

const steps = [
  { id: '1', label: 'Details', description: 'Basic info' },
  { id: '2', label: 'Review', description: 'Confirm values' },
  { id: '3', label: 'Done', description: 'Complete' },
];

export const Default: Story = { args: { steps, activeStep: 1 } };
export const FirstStep: Story = { args: { steps, activeStep: 0 } };
export const Complete: Story = { args: { steps, activeStep: 2, variant: 'primary' } };
