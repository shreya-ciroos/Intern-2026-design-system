import type { Meta, StoryObj } from '@storybook/react';
import { Markdown } from './Markdown';
import { InlineMarkdown } from './InlineMarkdown';

const meta = {
  title: 'Atoms/Markdown',
  component: Markdown,
  tags: ['autodocs'],
} satisfies Meta<typeof Markdown>;

export default meta;
type Story = StoryObj<typeof meta>;

const body = '## Heading\n\nParagraph with **bold** and `code`.\n\n- Item one\n- Item two';

export const Default: Story = { args: { children: body } };
export const Collapsible: Story = {
  args: { children: `${body}\n\n${body}`, enableExpand: true, collapsedHeight: 120 },
};

export const Inline: Story = {
  args: { children: 'Inline **bold** and `code`.' },
  render: (args) => <InlineMarkdown>{args.children}</InlineMarkdown>,
};
