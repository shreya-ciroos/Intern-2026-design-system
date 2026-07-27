/**
 * @fileoverview Storybook stories for the CollapsiblePanel component.
 *
 * Copyright (c) 2026 Ciroos, Inc. All rights reserved.
 */

import type { Meta, StoryObj } from '@storybook/react';
import { Text } from '../../atoms/Text';
import { CollapsiblePanel } from './CollapsiblePanel';

const meta = {
  title: 'Molecules/CollapsiblePanel',
  component: CollapsiblePanel,
  tags: ['autodocs'],
} satisfies Meta<typeof CollapsiblePanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Summary',
    children: <Text variant="small">Free-form panel body — charts, cards, whatever.</Text>,
  },
};

export const Closed: Story = {
  args: {
    title: 'Summary',
    defaultOpen: false,
    children: <Text variant="small">Hidden until expanded.</Text>,
  },
};
