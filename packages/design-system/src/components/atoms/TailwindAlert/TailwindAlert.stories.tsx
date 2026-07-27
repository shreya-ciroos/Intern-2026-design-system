import type { Meta, StoryObj } from '@storybook/react';
import { TailwindAlert, TailwindAlertTitle, TailwindAlertDescription } from './TailwindAlert';

const meta = {
  title: 'Atoms/TailwindAlert',
  component: TailwindAlert,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindAlert>;

export default meta;
type Story = StoryObj<typeof meta>;

const withTitle = (variant: NonNullable<Story['args']>['variant']) => ({
  variant,
  children: (
    <>
      <TailwindAlertTitle>Alert title</TailwindAlertTitle>
      <TailwindAlertDescription>Supporting description text.</TailwindAlertDescription>
    </>
  ),
});

export const Default: Story = { args: withTitle('default') };
export const Info: Story = { args: withTitle('info') };
export const Success: Story = { args: withTitle('success') };
export const Warning: Story = { args: withTitle('warning') };
export const Destructive: Story = { args: withTitle('destructive') };
