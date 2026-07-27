import type { Meta, StoryObj } from '@storybook/react';
import {
  TailwindTabs,
  TailwindTabsList,
  TailwindTabsTrigger,
  TailwindTabsContent,
} from './TailwindTabs';
import { Text } from '../Text/Text';

const meta = {
  title: 'Atoms/TailwindTabs',
  component: TailwindTabs,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

const TabsDemo = ({ variant }: { variant?: 'default' | 'underline' }) => (
  <TailwindTabs defaultValue="one" className="w-[360px]">
    <TailwindTabsList variant={variant}>
      <TailwindTabsTrigger value="one" variant={variant}>
        Overview
      </TailwindTabsTrigger>
      <TailwindTabsTrigger value="two" variant={variant}>
        Details
      </TailwindTabsTrigger>
    </TailwindTabsList>
    <TailwindTabsContent value="one">
      <Text>Overview panel content.</Text>
    </TailwindTabsContent>
    <TailwindTabsContent value="two">
      <Text>Details panel content.</Text>
    </TailwindTabsContent>
  </TailwindTabs>
);

export const Default: Story = { render: () => <TabsDemo /> };
export const Underline: Story = { render: () => <TabsDemo variant="underline" /> };
