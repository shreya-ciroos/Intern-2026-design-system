# DataTable Component

A powerful, generic data table component built with TanStack Table and Tailwind CSS, following shadcn/ui design patterns.

## Features

- ✅ Column sorting with visual indicators
- ✅ Column resizing with drag handles
- ✅ Custom cell rendering
- ✅ Automatic text truncation with ellipsis
- ✅ Tooltip support for truncated content
- ✅ TypeScript support
- ✅ Dark mode support
- ✅ Responsive design
- ✅ Empty state handling
- ✅ Flexible column configuration

## Installation

The component is part of the `@trinetra/design-system` package and requires the following peer dependencies:

```bash
npm install @tanstack/react-table lucide-react
```

## Basic Usage

```tsx
import { DataTable, DataTableColumn } from '@trinetra/design-system';

interface User {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'inactive';
}

const data: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', status: 'active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', status: 'inactive' },
];

const columns: DataTableColumn<User>[] = [
  {
    id: 'id',
    header: 'ID',
    accessorKey: 'id',
    sortable: true,
    width: 80,
  },
  {
    id: 'name',
    header: 'Name',
    accessorKey: 'name',
    sortable: true,
    width: 200,
  },
  {
    id: 'email',
    header: 'Email',
    accessorKey: 'email',
    sortable: true,
    width: 250,
  },
  {
    id: 'status',
    header: 'Status',
    accessorKey: 'status',
    sortable: true,
    width: 120,
    cell: ({ row }) => (
      <span
        className={`px-2 py-1 rounded ${
          row.original.status === 'active'
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
        }`}
      >
        {row.original.status}
      </span>
    ),
  },
];

export function MyTable() {
  return (
    <DataTable data={data} columns={columns} enableSorting={true} enableColumnResizing={true} />
  );
}
```

## API Reference

### DataTable Props

| Prop                   | Type                    | Default               | Description                          |
| ---------------------- | ----------------------- | --------------------- | ------------------------------------ |
| `data`                 | `T[]`                   | -                     | Array of data objects to display     |
| `columns`              | `DataTableColumn<T>[]`  | -                     | Column configuration array           |
| `enableSorting`        | `boolean`               | `true`                | Enable/disable sorting functionality |
| `enableColumnResizing` | `boolean`               | `true`                | Enable/disable column resizing       |
| `columnResizeMode`     | `'onChange' \| 'onEnd'` | `'onChange'`          | When to trigger resize updates       |
| `className`            | `string`                | -                     | Additional CSS classes               |
| `emptyStateMessage`    | `string`                | `'No data available'` | Message shown when no data           |

### DataTableColumn Props

| Prop          | Type                     | Default | Description                     |
| ------------- | ------------------------ | ------- | ------------------------------- |
| `id`          | `string`                 | -       | Unique column identifier        |
| `header`      | `string`                 | -       | Column header text              |
| `accessorKey` | `keyof T`                | -       | Property key to access data     |
| `cell`        | `({ row }) => ReactNode` | -       | Custom cell renderer function   |
| `sortable`    | `boolean`                | `true`  | Enable sorting for this column  |
| `resizable`   | `boolean`                | `true`  | Enable resizing for this column |
| `width`       | `number`                 | -       | Initial column width            |
| `minWidth`    | `number`                 | `100`   | Minimum column width            |
| `maxWidth`    | `number`                 | `500`   | Maximum column width            |

## Advanced Usage

### Custom Cell Rendering with Ellipsis

```tsx
const columns: DataTableColumn<User>[] = [
  {
    id: 'name',
    header: 'Name',
    accessorKey: 'name',
    width: 200,
    cell: ({ row }) => (
      <div
        className="truncate"
        title={row.original.name} // Tooltip shows full content
      >
        {row.original.name}
      </div>
    ),
  },
  {
    id: 'description',
    header: 'Description',
    accessorKey: 'description',
    width: 300,
    cell: ({ row }) => (
      <div
        className="truncate"
        title={row.original.description} // Tooltip for long descriptions
      >
        {row.original.description}
      </div>
    ),
  },
  {
    id: 'avatar',
    header: 'Avatar',
    width: 80,
    cell: ({ row }) => (
      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white">
        {row.original.name.charAt(0)}
      </div>
    ),
  },
  {
    id: 'actions',
    header: 'Actions',
    width: 150,
    cell: ({ row }) => (
      <div className="flex space-x-2">
        <button onClick={() => handleEdit(row.original)}>Edit</button>
        <button onClick={() => handleDelete(row.original)}>Delete</button>
      </div>
    ),
  },
];
```

### Disable Features Per Column

```tsx
const columns: DataTableColumn<User>[] = [
  {
    id: 'name',
    header: 'Name',
    accessorKey: 'name',
    sortable: false, // Disable sorting for this column
    resizable: false, // Disable resizing for this column
  },
];
```

### Text Truncation and Ellipsis

The DataTable automatically truncates long content with ellipsis. When you resize columns, more content becomes visible:

```tsx
const columns: DataTableColumn<User>[] = [
  {
    id: 'longText',
    header: 'Long Description',
    accessorKey: 'description',
    width: 200, // Initial width shows truncated content
    minWidth: 150,
    maxWidth: 500, // When resized to max, shows full content
    cell: ({ row }) => (
      <div
        className="truncate"
        title={row.original.description} // Hover tooltip shows full text
      >
        {row.original.description}
      </div>
    ),
  },
];
```

**Key Features:**

- Content longer than column width automatically shows ellipsis (...)
- Hover over truncated content to see full text in tooltip
- Resize columns to reveal more/less content
- Works with both text and custom components

### Custom Empty State

```tsx
<DataTable
  data={[]}
  columns={columns}
  emptyStateMessage="No users found. Add some users to get started."
/>
```

## Styling

The component uses Tailwind CSS classes and supports dark mode out of the box. You can customize the appearance by overriding the default classes or by wrapping the component in a custom container with additional styles.

## TypeScript

The component is fully typed and will infer types from your data structure:

```tsx
interface CustomData {
  id: string;
  customField: number;
}

// TypeScript will enforce that columns match the CustomData interface
const columns: DataTableColumn<CustomData>[] = [
  {
    id: 'id',
    header: 'ID',
    accessorKey: 'id', // ✅ Valid - 'id' exists in CustomData
  },
  {
    id: 'invalid',
    header: 'Invalid',
    accessorKey: 'nonExistent', // ❌ TypeScript error - property doesn't exist
  },
];
```
