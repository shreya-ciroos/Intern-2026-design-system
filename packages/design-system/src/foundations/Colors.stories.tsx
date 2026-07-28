import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useRef, useState } from 'react';

/**
 * Colors
 *
 * All color tokens in the design system, grouped by purpose. Each swatch reads
 * its live CSS variable, so the colors update automatically when you toggle
 * between light and dark mode using the Theme toolbar control.
 *
 * Use these token names in components (e.g. `bg-[var(--color-card-card)]`) —
 * never hardcode a hex value.
 */

type Token = { name: string; comment?: string };

const groups: { title: string; tokens: Token[] }[] = [
  {
    title: 'Background',
    tokens: [
      { name: '--color-background-default', comment: 'Page background' },
      { name: '--color-background-notificationscenter' },
      { name: '--color-background-filterchip' },
    ],
  },
  {
    title: 'Card / Surface',
    tokens: [
      { name: '--color-card-card', comment: 'Default surface' },
      { name: '--color-card-card-2' },
      { name: '--color-card-card-3' },
    ],
  },
  {
    title: 'Border',
    tokens: [
      { name: '--color-border-border' },
      { name: '--color-border-border-2' },
    ],
  },
  {
    title: 'Text',
    tokens: [
      { name: '--color-text-primary' },
      { name: '--color-text-secondary' },
      { name: '--color-text-link' },
      { name: '--color-text-button', comment: 'Text on buttons' },
      { name: '--color-text-color' },
    ],
  },
  {
    title: 'Icon',
    tokens: [
      { name: '--color-icon-primary' },
      { name: '--color-icon-secondary' },
    ],
  },
  {
    title: 'Accent',
    tokens: [
      { name: '--color-accent-primary' },
      { name: '--color-accent-primary-2' },
      { name: '--color-accent-primary-3' },
      { name: '--color-accent-secondary' },
    ],
  },
  {
    title: 'Status',
    tokens: [
      { name: '--color-other-success' },
      { name: '--color-other-success-bg' },
      { name: '--color-other-success-border' },
      { name: '--color-other-warning' },
      { name: '--color-other-destructive' },
      { name: '--color-other-info' },
      { name: '--color-other-queued' },
    ],
  },
  {
    title: 'Agents',
    tokens: [
      { name: '--color-agents-audit' },
      { name: '--color-agents-log' },
      { name: '--color-agents-meltagent' },
      { name: '--color-agents-rca' },
      { name: '--color-agents-aws' },
      { name: '--color-agents-k8s' },
      { name: '--color-agents-kgraphagent' },
      { name: '--color-agents-metricagent' },
      { name: '--color-agents-loadbalanceragent' },
    ],
  },
];

function Swatch({ token }: { token: Token }) {
  const swatchRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState('');

  useEffect(() => {
    const read = () => {
      if (swatchRef.current) {
        setValue(getComputedStyle(swatchRef.current).backgroundColor);
      }
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      style={{
        border: '1px solid var(--color-border-border)',
        borderRadius: 8,
        overflow: 'hidden',
        background: 'var(--color-card-card)',
      }}
    >
      <div
        ref={swatchRef}
        style={{
          height: 64,
          background: `var(${token.name})`,
          borderBottom: '1px solid var(--color-border-border)',
        }}
      />
      <div style={{ padding: '8px 10px' }}>
        <code
          style={{
            fontSize: 12,
            fontFamily: 'monospace',
            color: 'var(--color-text-primary)',
            wordBreak: 'break-all',
          }}
        >
          {token.name}
        </code>
        <div
          style={{
            fontSize: 11,
            fontFamily: 'monospace',
            color: 'var(--color-text-secondary)',
            marginTop: 4,
          }}
        >
          {value}
        </div>
        {token.comment && (
          <div
            style={{
              fontSize: 11,
              color: 'var(--color-text-secondary)',
              marginTop: 2,
            }}
          >
            {token.comment}
          </div>
        )}
      </div>
    </div>
  );
}

function ColorPalette() {
  return (
    <div
      style={{
        padding: 24,
        background: 'var(--color-background-default)',
        color: 'var(--color-text-primary)',
        minHeight: '100vh',
      }}
    >
      {groups.map((group) => (
        <section key={group.title} style={{ marginBottom: 32 }}>
          <h3
            style={{
              fontSize: 14,
              fontWeight: 600,
              margin: '0 0 12px',
              color: 'var(--color-text-primary)',
            }}
          >
            {group.title}
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: 12,
            }}
          >
            {group.tokens.map((token) => (
              <Swatch key={token.name} token={token} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const meta = {
  title: 'Foundations/Colors',
  component: ColorPalette,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ColorPalette>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllColors: Story = {};