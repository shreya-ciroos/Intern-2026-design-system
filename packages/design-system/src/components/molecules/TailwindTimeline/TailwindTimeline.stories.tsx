import type { Meta, StoryObj } from '@storybook/react';
import { Text } from '@/components';
import { TailwindTimeline } from './TailwindTImeline';

const meta = {
  title: 'Molecules/TailwindTimeline',
  component: TailwindTimeline,
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindTimeline>;

export default meta;
type Story = StoryObj<typeof meta>;

const sampleTimelineItems = [
  <div key="1">
    <Text variant="h4">Test</Text>
    <Text variant="h4">Test</Text>
    <div className="my-custom20 border-none shadow-none">
      <div className="px-0 xl:px-sx">
        <Text>Test text</Text>
      </div>
    </div>
  </div>,
  <div key="2">
    <Text variant="h4">Test text</Text>
    <Text variant="h4">Test</Text>
    <div className="my-custom20 border-none shadow-none">
      <div className="px-0 xl:px-sm">
        <Text>Test</Text>
      </div>
    </div>
  </div>,
];

const shortTimelineItems = [
  <div key="1">
    <Text variant="h4">Project Launch</Text>
    <Text>2024</Text>
    <Text>Initial project setup and team formation.</Text>
  </div>,
  <div key="2">
    <Text variant="h4">First Release</Text>
    <Text>2024</Text>
    <Text>Successfully deployed the first version to production.</Text>
  </div>,
];

export const Default: Story = {
  args: {
    items: sampleTimelineItems,
  },
};

export const ShortTimeline: Story = {
  args: {
    items: shortTimelineItems,
  },
};

export const SingleItem: Story = {
  args: {
    items: [
      <div key="1">
        <Text variant="h4">Single Event</Text>
        <Text>2024</Text>
        <Text>This timeline contains only one event.</Text>
      </div>,
    ],
  },
};

export const CustomClassName: Story = {
  args: {
    items: shortTimelineItems,
    className: 'bg-gray-50 p-8 rounded-lg',
  },
};
