import type { Meta, StoryObj } from '@storybook/react';
import { DataTable, DataTableColumn } from './DataTable';
import type { DataTableProps } from './DataTable';

const meta = {
  title: 'Molecules/DataTable',
  component: DataTable,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    enableSorting: {
      control: { type: 'boolean' },
    },
    enableColumnResizing: {
      control: { type: 'boolean' },
    },
  },
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<DataTableProps<User>>;

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive';
  lastLogin: string;
  department: string;
}

const sampleData: User[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: 'Admin',
    status: 'active',
    lastLogin: '2024-01-15',
    department: 'Engineering',
  },
  {
    id: 2,
    name: 'Jane Smith with a Very Long Name That Should Be Truncated',
    email: 'jane.smith.with.a.very.long.email.address@example.com',
    role: 'User',
    status: 'active',
    lastLogin: '2024-01-14',
    department: 'Marketing & Sales Operations',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob.johnson@example.com',
    role: 'Manager',
    status: 'inactive',
    lastLogin: '2024-01-10',
    department: 'Sales',
  },
  {
    id: 4,
    name: 'Alice Brown',
    email: 'alice.brown@example.com',
    role: 'User',
    status: 'active',
    lastLogin: '2024-01-16',
    department: 'Engineering',
  },
  {
    id: 5,
    name: 'Charlie Wilson',
    email: 'charlie.wilson@example.com',
    role: 'Admin',
    status: 'active',
    lastLogin: '2024-01-13',
    department: 'Operations',
  },
];

const basicColumns: DataTableColumn<User>[] = [
  {
    id: 'id',
    header: 'ID',
    accessorKey: 'id',
    sortable: true,
    width: 80,
    minWidth: 60,
    maxWidth: 100,
  },
  {
    id: 'name',
    header: 'Name',
    accessorKey: 'name',
    sortable: true,
    width: 200,
    minWidth: 150,
    maxWidth: 300,
    cell: ({ row }) => (
      <div className="truncate" title={row.original.name}>
        {row.original.name}
      </div>
    ),
  },
  {
    id: 'email',
    header: 'Email',
    accessorKey: 'email',
    sortable: true,
    width: 250,
    minWidth: 200,
    maxWidth: 400,
    cell: ({ row }) => (
      <div className="truncate" title={row.original.email}>
        {row.original.email}
      </div>
    ),
  },
  {
    id: 'role',
    header: 'Role',
    accessorKey: 'role',
    sortable: true,
    width: 120,
    minWidth: 100,
    maxWidth: 150,
  },
  {
    id: 'status',
    header: 'Status',
    accessorKey: 'status',
    sortable: true,
    width: 100,
    cell: ({ row }) => (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          row.original.status === 'active'
            ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
            : 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
        }`}
      >
        {row.original.status}
      </span>
    ),
  },
  {
    id: 'department',
    header: 'Department',
    accessorKey: 'department',
    sortable: true,
    width: 150,
    minWidth: 120,
    maxWidth: 200,
    cell: ({ row }) => (
      <div className="truncate" title={row.original.department}>
        {row.original.department}
      </div>
    ),
  },
  {
    id: 'lastLogin',
    header: 'Last Login',
    accessorKey: 'lastLogin',
    sortable: true,
    width: 150,
    cell: ({ row }) => new Date(row.original.lastLogin).toLocaleDateString(),
  },
];

export const Default: Story = {
  args: {
    data: sampleData,
    columns: basicColumns as DataTableColumn<User>[],
    enableSorting: true,
    enableColumnResizing: true,
  },
};

export const WithoutSorting: Story = {
  args: {
    data: sampleData,
    columns: basicColumns.map((col) => ({ ...col, sortable: false })) as DataTableColumn<User>[],
    enableSorting: false,
    enableColumnResizing: true,
  },
};

export const WithoutColumnResizing: Story = {
  args: {
    data: sampleData,
    columns: basicColumns as DataTableColumn<User>[],
    enableSorting: true,
    enableColumnResizing: false,
  },
};

export const EmptyState: Story = {
  args: {
    data: [],
    columns: basicColumns as DataTableColumn<User>[],
    enableSorting: true,
    enableColumnResizing: true,
    emptyStateMessage: 'No users found. Add some users to get started.',
  },
};

export const CustomEmptyMessage: Story = {
  args: {
    data: [],
    columns: basicColumns as DataTableColumn<User>[],
    enableSorting: true,
    enableColumnResizing: true,
    emptyStateMessage: 'Your custom empty state message goes here!',
  },
};

const customColumns: DataTableColumn<User>[] = [
  {
    id: 'avatar',
    header: 'Avatar',
    width: 80,
    cell: ({ row }) => (
      <div className="flex items-center justify-center">
        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
          {row.original.name.charAt(0)}
        </div>
      </div>
    ),
  },
  {
    id: 'userInfo',
    header: 'User Information',
    width: 300,
    cell: ({ row }) => (
      <div>
        <div className="font-medium text-gray-900 dark:text-gray-100">{row.original.name}</div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{row.original.email}</div>
        <div className="text-xs text-gray-400 dark:text-gray-500">{row.original.department}</div>
      </div>
    ),
  },
  {
    id: 'roleStatus',
    header: 'Role & Status',
    width: 200,
    cell: ({ row }) => (
      <div className="space-y-1">
        <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
          {row.original.role}
        </div>
        <span
          className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
            row.original.status === 'active'
              ? 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100'
              : 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
          }`}
        >
          {row.original.status}
        </span>
      </div>
    ),
  },
  {
    id: 'actions',
    header: 'Actions',
    width: 150,
    cell: () => (
      <div className="flex space-x-2">
        <button className="px-3 py-1 text-xs bg-blue-100 text-blue-800 rounded-md hover:bg-blue-200 dark:bg-blue-800 dark:text-blue-100 dark:hover:bg-blue-700">
          Edit
        </button>
        <button className="px-3 py-1 text-xs bg-red-100 text-red-800 rounded-md hover:bg-red-200 dark:bg-red-800 dark:text-red-100 dark:hover:bg-red-700">
          Delete
        </button>
      </div>
    ),
  },
];

export const CustomCells: Story = {
  args: {
    data: sampleData,
    columns: customColumns as DataTableColumn<User>[],
    enableSorting: false,
    enableColumnResizing: true,
  },
};
