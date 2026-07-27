import type { Meta, StoryObj } from '@storybook/react';
import { SettingsIcon } from 'lucide-react';
import { TailwindAccordion, Text, TailwindButton } from '@/components';

const meta = {
  title: 'Molecules/TailwindAccordion',
  component: TailwindAccordion,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
} satisfies Meta<typeof TailwindAccordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      {
        id: '1',
        title: 'Accordion Item 1',
        content: <Text>This is the content of the first accordion item.</Text>,
        defaultExpanded: true,
      },
      {
        id: '2',
        title: 'Accordion Item 2',
        content: <Text>This is the content of the second accordion item.</Text>,
      },
      {
        id: '3',
        title: 'Accordion Item 3',
        content: <Text>This is the content of the third accordion item.</Text>,
      },
    ],
  },
};

export const WithMultipleExpanded: Story = {
  args: {
    allowMultiple: true,
    items: [
      {
        id: '1',
        title: 'Accordion Item 1',
        content: <Text>This is the content of the first accordion item.</Text>,
        defaultExpanded: true,
      },
      {
        id: '2',
        title: 'Accordion Item 2',
        content: <Text>This is the content of the second accordion item.</Text>,
        defaultExpanded: true,
      },
      {
        id: '3',
        title: 'Accordion Item 3',
        content: <Text>This is the content of the third accordion item.</Text>,
      },
    ],
  },
};

export const WithRichContent: Story = {
  args: {
    items: [
      {
        id: '1',
        title: 'Settings',
        content: (
          <div>
            <Text variant="title1" gutterBottom>
              Configure your application settings here.
            </Text>
            <div className="flex gap-sm mt-sm">
              <TailwindButton>Save</TailwindButton>
              <TailwindButton>Cancel</TailwindButton>
            </div>
          </div>
        ),
      },
      {
        id: '2',
        title: 'User Information',
        content: (
          <div>
            <Text gutterBottom>User details and preferences can be managed here.</Text>
            <div className="flex flex-col gap-xs mt-sm">
              <Text>Username: johndoe</Text>
              <Text>Email: john.doe@example.com</Text>
              <Text>Role: Administrator</Text>
            </div>
          </div>
        ),
      },
    ],
  },
};

export const CustomIcon: Story = {
  args: {
    items: [
      {
        id: '1',
        title: 'Custom Icon Example',
        content: <Text>This accordion item has a custom expand icon.</Text>,
        expandIcon: <SettingsIcon />,
      },
      {
        id: '2',
        title: 'Default Icon',
        content: <Text>This accordion item uses the default expand icon.</Text>,
      },
    ],
  },
};

export const DisabledItem: Story = {
  args: {
    items: [
      {
        id: '1',
        title: 'Active Accordion Item',
        content: <Text>This is an active accordion item.</Text>,
      },
      {
        id: '2',
        title: 'Disabled Accordion Item',
        content: <Text>This content will not be accessible because the item is disabled.</Text>,
        disabled: true,
      },
    ],
  },
};
