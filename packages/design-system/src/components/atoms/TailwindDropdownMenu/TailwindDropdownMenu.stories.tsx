import type { Meta, StoryObj } from '@storybook/react';
import { MoreVertical, User, Settings, LogOut, Plus, Edit, Trash } from 'lucide-react';
import { TailwindDropdownMenu } from './TailwindDropdownMenu';
import { TailwindButton } from '../TailwindButton/TailwindButton';

const meta = {
  title: 'Atoms/TailwindDropdownMenu',
  component: TailwindDropdownMenu,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof TailwindDropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

const iconTrigger = (
  <TailwindButton variant="ghost" aria-label="Open menu">
    <MoreVertical className="h-4 w-4" />
  </TailwindButton>
);

export const Default: Story = {
  args: {
    trigger: (
      <TailwindButton variant="outline" aria-label="Open menu">
        <MoreVertical className="h-4 w-4" />
      </TailwindButton>
    ),
    items: [
      {
        id: 'profile',
        label: 'Profile',
        icon: <User className="h-4 w-4" />,
        shortcut: '⌘P',
        onClick: () => console.log('Profile clicked'),
      },
      {
        id: 'settings',
        label: 'Settings',
        icon: <Settings className="h-4 w-4" />,
        shortcut: '⌘S',
        onClick: () => console.log('Settings clicked'),
      },
      {
        id: 'separator1',
        type: 'separator',
        label: '',
      },
      {
        id: 'logout',
        label: 'Log out',
        icon: <LogOut className="h-4 w-4" />,
        shortcut: '⌘Q',
        onClick: () => console.log('Logout clicked'),
      },
    ],
  },
};

export const WithLabel: Story = {
  args: {
    trigger: (
      <TailwindButton variant="outline">
        Actions
        <MoreVertical className="ml-2 h-4 w-4" />
      </TailwindButton>
    ),
    items: [
      {
        id: 'label1',
        type: 'label',
        label: 'Quick Actions',
      },
      {
        id: 'create',
        label: 'Create New',
        icon: <Plus className="h-4 w-4" />,
        onClick: () => console.log('Create clicked'),
      },
      {
        id: 'edit',
        label: 'Edit Selected',
        icon: <Edit className="h-4 w-4" />,
        onClick: () => console.log('Edit clicked'),
      },
      {
        id: 'separator1',
        type: 'separator',
        label: '',
      },
      {
        id: 'label2',
        type: 'label',
        label: 'Danger Zone',
      },
      {
        id: 'delete',
        label: 'Delete',
        icon: <Trash className="h-4 w-4" />,
        onClick: () => console.log('Delete clicked'),
      },
    ],
  },
};

export const SimpleList: Story = {
  args: {
    trigger: <TailwindButton variant="default">Menu</TailwindButton>,
    items: [
      {
        id: 'item1',
        label: 'First Item',
        onClick: () => console.log('Item 1 clicked'),
      },
      {
        id: 'item2',
        label: 'Second Item',
        onClick: () => console.log('Item 2 clicked'),
      },
      {
        id: 'item3',
        label: 'Third Item',
        disabled: true,
        onClick: () => console.log('Item 3 clicked'),
      },
      {
        id: 'separator1',
        type: 'separator',
        label: '',
      },
      {
        id: 'item4',
        label: 'Last Item',
        onClick: () => console.log('Item 4 clicked'),
      },
    ],
  },
};

export const WithIcons: Story = {
  args: {
    trigger: iconTrigger,
    items: [
      {
        id: 'profile',
        label: 'My Profile',
        icon: <User className="h-4 w-4" />,
        onClick: () => console.log('Profile clicked'),
      },
      {
        id: 'settings',
        label: 'Preferences',
        icon: <Settings className="h-4 w-4" />,
        onClick: () => console.log('Settings clicked'),
      },
      {
        id: 'separator1',
        type: 'separator',
        label: '',
      },
      {
        id: 'logout',
        label: 'Sign Out',
        icon: <LogOut className="h-4 w-4" />,
        onClick: () => console.log('Logout clicked'),
      },
    ],
  },
};
