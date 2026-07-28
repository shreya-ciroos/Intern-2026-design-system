import type { Meta, StoryObj } from '@storybook/react';
import { useEffect, useRef, useState } from 'react';

/**
 * Typography
 *
 * The type scale, font weights, and font family used across the design system.
 * Each row previews the style and shows the token names that produce it. Use
 * these tokens (e.g. `font-size: var(--text-h1)`) — never hardcode a pixel size.
 *
 * Typography tokens are the same in light and dark mode.
 */

type TypeStyle = {
  name: string;
  sizeToken: string;
  leadingToken: string;
};

const typeScale: TypeStyle[] = [
  { name: 'Heading 1', sizeToken: '--text-h1', leadingToken: '--leading-h1' },
  { name: 'Heading 2', sizeToken: '--text-h2', leadingToken: '--leading-h2' },
  { name: 'Heading 3', sizeToken: '--text-h3', leadingToken: '--leading-h3' },
  { name: 'Heading 4', sizeToken: '--text-h4', leadingToken: '--leading-h4' },
  { name: 'Title 1', sizeToken: '--text-title1', leadingToken: '--leading-title1' },
  { name: 'Title 2', sizeToken: '--text-title2', leadingToken: '--leading-title2' },
  { name: 'Small', sizeToken: '--text-small', leadingToken: '--leading-small' },
  { name: 'Micro', sizeToken: '--text-micro', leadingToken: '--leading-micro' },
];

const weights: { name: string; token: string }[] = [
  { name: 'Regular', token: '--font-weight-regular' },
  { name: 'Medium', token: '--font-weight-medium' },
  { name: 'Bold', token: '--font-weight-bold' },
];

function useTokenValue(cssVar: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState('');
  useEffect(() => {
    if (ref.current) {
      setValue(getComputedStyle(ref.current).getPropertyValue(cssVar).trim());
    }
  }, [cssVar]);
  return { ref, value };
}

function TypeRow({ style }: { style: TypeStyle }) {
  const { ref, value: size } = useTokenValue(style.sizeToken);
  const { value: leading } = useTokenValue(style.leadingToken);

  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 24,
        padding: '16px 0',
        borderBottom: '1px solid var(--color-border-border)',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-family), sans-serif',
          fontSize: `var(${style.sizeToken})`,
          lineHeight: `var(${style.leadingToken})`,
          color: 'var(--color-text-primary)',
          flex: 1,
        }}
      >
        {style.name}
      </div>
      <div
        style={{
          fontFamily: 'monospace',
          fontSize: 12,
          color: 'var(--color-text-secondary)',
          textAlign: 'right',
          minWidth: 260,
        }}
      >
        <div>{style.sizeToken}: {size}</div>
        <div>{style.leadingToken}: {leading}</div>
      </div>
    </div>
  );
}

function WeightRow({ weight }: { weight: { name: string; token: string } }) {
  const { ref, value } = useTokenValue(weight.token);
  return (
    <div
      ref={ref}
      style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 24,
        padding: '12px 0',
        borderBottom: '1px solid var(--color-border-border)',
      }}
    >
      <div
        style={{
          fontFamily: 'var(--font-family), sans-serif',
          fontSize: 20,
          fontWeight: `var(${weight.token})` as React.CSSProperties['fontWeight'],
          color: 'var(--color-text-primary)',
          flex: 1,
        }}
      >
        {weight.name} — The quick brown fox
      </div>
      <div
        style={{
          fontFamily: 'monospace',
          fontSize: 12,
          color: 'var(--color-text-secondary)',
          textAlign: 'right',
          minWidth: 260,
        }}
      >
        {weight.token}: {value}
      </div>
    </div>
  );
}

function FontFamilyBlock() {
  const { ref, value } = useTokenValue('--font-family');
  return (
    <div ref={ref} style={{ marginBottom: 8 }}>
      <div
        style={{
          fontFamily: 'var(--font-family), sans-serif',
          fontSize: 32,
          color: 'var(--color-text-primary)',
        }}
      >
        {value || 'Poppins'}
      </div>
      <code
        style={{
          fontFamily: 'monospace',
          fontSize: 12,
          color: 'var(--color-text-secondary)',
        }}
      >
        --font-family: {value}
      </code>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 40 }}>
      <h3
        style={{
          fontSize: 14,
          fontWeight: 600,
          margin: '0 0 8px',
          color: 'var(--color-text-primary)',
        }}
      >
        {title}
      </h3>
      {children}
    </section>
  );
}

function TypographySpecimen() {
  return (
    <div
      style={{
        padding: 24,
        background: 'var(--color-background-default)',
        color: 'var(--color-text-primary)',
        minHeight: '100vh',
      }}
    >
      <Section title="Font family">
        <FontFamilyBlock />
      </Section>

      <Section title="Type scale">
        {typeScale.map((style) => (
          <TypeRow key={style.name} style={style} />
        ))}
      </Section>

      <Section title="Font weights">
        {weights.map((weight) => (
          <WeightRow key={weight.name} weight={weight} />
        ))}
      </Section>
    </div>
  );
}

const meta = {
  title: 'Foundations/Typography',
  component: TypographySpecimen,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof TypographySpecimen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllTypography: Story = {};