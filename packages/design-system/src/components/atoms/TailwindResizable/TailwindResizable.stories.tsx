import type { Meta, StoryObj } from '@storybook/react';
import {
  TailwindResizablePanelGroup,
  TailwindResizablePanel,
  TailwindResizableHandle,
} from './TailwindResizable';

const meta = {
  title: 'Atoms/TailwindResizable',
  component: TailwindResizablePanelGroup,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindResizablePanelGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  args: { direction: 'horizontal' },
  render: (args) => (
    <TailwindResizablePanelGroup {...args} className="h-40 w-[480px] rounded border">
      <TailwindResizablePanel defaultSize={50} className="p-4">
        Left panel
      </TailwindResizablePanel>
      <TailwindResizableHandle withHandle />
      <TailwindResizablePanel defaultSize={50} className="p-4">
        Right panel
      </TailwindResizablePanel>
    </TailwindResizablePanelGroup>
  ),
};
