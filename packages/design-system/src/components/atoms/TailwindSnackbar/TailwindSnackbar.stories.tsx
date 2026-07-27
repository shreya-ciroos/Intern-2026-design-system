import type { Meta, StoryObj } from '@storybook/react';
import { TailwindSnackbar, snackbar } from './TailwindSnackbar';
import { TailwindButton } from '../TailwindButton/TailwindButton';

const meta = {
  title: 'Atoms/TailwindSnackbar',
  component: TailwindSnackbar,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindSnackbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Variants: Story = {
  render: () => (
    <>
      <TailwindSnackbar />
      <div className="flex flex-wrap gap-2">
        <TailwindButton onClick={() => snackbar.success('Saved successfully')}>
          Success
        </TailwindButton>
        <TailwindButton variant="outline" onClick={() => snackbar.error('Something went wrong')}>
          Error
        </TailwindButton>
        <TailwindButton variant="outline" onClick={() => snackbar.warning('Check your input')}>
          Warning
        </TailwindButton>
        <TailwindButton variant="outline" onClick={() => snackbar.info('New update available')}>
          Info
        </TailwindButton>
      </div>
    </>
  ),
};
