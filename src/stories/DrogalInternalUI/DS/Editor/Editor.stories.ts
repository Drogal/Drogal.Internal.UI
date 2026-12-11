import type { Meta, StoryObj } from '@storybook/react-vite';

import '../../../../theme.css'
import { Editor } from '../../../../components/Input/Editor';

const meta = {
  title: 'Drogal Internal UI/DS/Editor',
  component: Editor,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    classNameTitle: {
      control: 'text',
      description: 'Classe extra no título, somada a <code>drg-label-input</code>. Aceita classes do projeto ou utilitários do PrimeFlex (ex.: <code>text-primary font-bold</code>).',
      table: { type: { summary: 'string' } },
    },
  },
} satisfies Meta<typeof Editor>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    title: 'Rich Text Editor',
    placeholder: 'Start typing here...',
  },
};
