import React from 'react';
import { DataTable, DataTableColumn } from './DataTable';

interface ExampleData {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'inactive';
  role: string;
  createdAt: string;
}

const sampleData: ExampleData[] = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    status: 'active',
    role: 'Admin',
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    status: 'inactive',
    role: 'User',
    createdAt: '2024-01-14T09:15:00Z',
  },
  {
    id: 3,
    name: 'Bob Johnson',
    email: 'bob@example.com',
    status: 'active',
    role: 'Manager',
    createdAt: '2024-01-13T14:45:00Z',
  },
];

const columns: DataTableColumn<ExampleData>[] = [
  {
    id: 'id',
    header: 'ID',
    accessorKey: 'id',
    sortable: true,
    width: 80,
    minWidth: 60,
    maxWidth: 120,
  },
  {
    id: 'name',
    header: 'Name',
    accessorKey: 'name',
    sortable: true,
    width: 200,
    minWidth: 150,
    maxWidth: 300,
  },
  {
    id: 'email',
    header: 'Email',
    accessorKey: 'email',
    sortable: true,
    width: 250,
    minWidth: 200,
    maxWidth: 400,
  },
  {
    id: 'status',
    header: 'Status',
    accessorKey: 'status',
    sortable: true,
    width: 120,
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
    id: 'role',
    header: 'Role',
    accessorKey: 'role',
    sortable: true,
    width: 120,
    minWidth: 100,
    maxWidth: 150,
  },
  {
    id: 'createdAt',
    header: 'Created At',
    accessorKey: 'createdAt',
    sortable: true,
    width: 150,
    cell: ({ row }) => new Date(row.original.createdAt).toLocaleDateString(),
  },
];

export const DataTableExample: React.FC = () => {
  return (
    <div className="p-6 space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          DataTable Example
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          This is a fully-featured data table with sorting and column resizing capabilities.
        </p>
      </div>

      <DataTable
        data={sampleData}
        columns={columns}
        enableSorting={true}
        enableColumnResizing={true}
        emptyStateMessage="No data available."
        className="shadow-lg"
      />

      <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Features:</h3>
        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
          <li>Column sorting (click on column headers)</li>
          <li>Column resizing (drag the right edge of columns)</li>
          <li>Custom cell rendering</li>
          <li>Responsive design with dark mode support</li>
          <li>Empty state handling</li>
          <li>TypeScript support</li>
        </ul>
      </div>
    </div>
  );
};
