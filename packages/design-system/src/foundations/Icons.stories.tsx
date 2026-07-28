import type { Meta, StoryObj } from '@storybook/react';
import { TailwindIcon } from '../components/atoms/TailwindIcon/TailwindIcon';

/**
 * Icons
 *
 * Icons are rendered via the TailwindIcon component, which wraps lucide-react.
 * Reference an icon by its lucide name (e.g. `<TailwindIcon name="Settings" />`)
 * and pick a size. Icon color comes from the `--color-icon-primary` token, so
 * icons adapt automatically to light and dark mode.
 */

// A curated set of common icons. These are lucide-react names — browse the full
// set at https://lucide.dev. Add or remove names here as the system grows.
const iconNames = [
  'Copy', 'Search', 'Moon', 'Sun', 'Plus', 'Settings',
  'CircleCheck', 'Lock', 'LockOpen', 'Eye', 'EyeOff', 'Download',
  'Trash2', 'Pencil', 'ChevronRight', 'ChevronLeft', 'ChevronDown', 'ChevronUp',
  'ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'ExternalLink', 'Link',
  'MessageSquare', 'Calendar', 'Clock', 'Paperclip', 'AtSign', 'Star',
  'Mail', 'Phone', 'LoaderCircle', 'GripVertical', 'X', 'Ban',
  'Bell', 'Info', 'CircleHelp', 'TriangleAlert', 'Check', 'Minus',
] as const;

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

function IconTile({ name }: { name: string }) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        padding: 16,
        border: '1px solid var(--color-border-border)',
        borderRadius: 8,
        background: 'var(--color-card-card)',
      }}
    >
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <TailwindIcon name={name as any} size="lg" />
      <code
        style={{
          fontSize: 11,
          fontFamily: 'monospace',
          color: 'var(--color-text-secondary)',
          textAlign: 'center',
          wordBreak: 'break-all',
        }}
      >
        {name}
      </code>
    </div>
  );
}

function IconGallery() {
  return (
    <div
      style={{
        padding: 24,
        background: 'var(--color-background-default)',
        color: 'var(--color-text-primary)',
        minHeight: '100vh',
      }}
    >
      <section style={{ marginBottom: 40 }}>
        <h3
          style={{
            fontSize: 14,
            fontWeight: 600,
            margin: '0 0 12px',
            color: 'var(--color-text-primary)',
          }}
        >
          Sizes
        </h3>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 24 }}>
          {sizes.map((size) => (
            <div
              key={size}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
            >
              <TailwindIcon name="Settings" size={size} />
              <code
                style={{
                  fontSize: 11,
                  fontFamily: 'monospace',
                  color: 'var(--color-text-secondary)',
                }}
              >
                {size}
              </code>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3
          style={{
            fontSize: 14,
            fontWeight: 600,
            margin: '0 0 12px',
            color: 'var(--color-text-primary)',
          }}
        >
          Common icons
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
            gap: 12,
          }}
        >
          {iconNames.map((name) => (
            <IconTile key={name} name={name} />
          ))}
        </div>
      </section>
    </div>
  );
}

const meta = {
  title: 'Foundations/Icons',
  component: IconGallery,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof IconGallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllIcons: Story = {};