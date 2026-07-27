import type { Meta, StoryObj } from '@storybook/react';
import { TailwindRadioGroup, TailwindRadioGroupItem } from './TailwindRadio';
import { Text } from '../Text/Text';

const meta = {
  title: 'Atoms/TailwindRadio',
  component: TailwindRadioGroup,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindRadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <TailwindRadioGroup defaultValue="a" className="gap-3">
      <label className="flex items-center gap-2">
        <TailwindRadioGroupItem value="a" />
        <Text>Option A</Text>
      </label>
      <label className="flex items-center gap-2">
        <TailwindRadioGroupItem value="b" />
        <Text>Option B</Text>
      </label>
    </TailwindRadioGroup>
  ),
};
