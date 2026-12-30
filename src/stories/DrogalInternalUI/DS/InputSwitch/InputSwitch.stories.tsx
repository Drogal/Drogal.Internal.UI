import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { InputSwitch, type InputSwitchDrgProps } from '../../../../components/Input/InputSwitch';
import '../../../../theme.css';

const meta = {
  title: 'Drogal Internal UI/DS/InputSwitch',
  component: InputSwitch,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Alterna um valor ligado/desligado. Na variante <strong>rounded</strong>, o switch fica em pílula. Na variante <strong>card</strong> (Toggle Field), a caixa inteira é clicável e mostra título e descrição; ligada, fica azul.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    classNameTitle: {
      control: 'text',
      description: 'Classe extra no título. No <code>default</code>, no <code>rounded</code> e no <code>segmented</code> vai no <code>label</code>; no <code>card</code>, no título da caixa (ex.: <code>text-primary font-bold</code>).',
      table: { type: { summary: 'string' } },
    },
    title: {
      control: 'text',
      description: 'Rótulo. No `default` e no `rounded` fica acima do switch; no `card`, ao lado, como título.',
      table: { type: { summary: 'string' } },
    },
    description: {
      control: 'text',
      description: 'Texto de apoio abaixo do título (só no `card`)',
      table: { type: { summary: 'string' } },
    },
    variant: {
      control: 'select',
      options: ['default', 'rounded', 'card', 'segmented'],
      description: 'Variante visual',
      table: { type: { summary: "'default' | 'rounded' | 'card' | 'segmented'" }, defaultValue: { summary: 'default' } },
    },
    options: {
      control: 'object',
      description: 'Opções do `segmented` (duas ou mais)',
      table: { type: { summary: '{ label, value, disabled? }[]' } },
    },
    value: {
      control: 'text',
      description: 'Opção selecionada no `segmented`',
      table: { type: { summary: 'string | number' } },
    },
    onValueChange: {
      action: 'onValueChange',
      description: 'Chamado ao escolher uma opção no `segmented`, com o `value` dela',
      table: { type: { summary: '(value: string | number) => void' } },
    },
    checked: {
      control: 'boolean',
      description: 'Valor do switch',
      table: { type: { summary: 'boolean' } },
    },
    disabled: {
      control: 'boolean',
      table: { type: { summary: 'boolean' } },
    },
  },
} satisfies Meta<typeof InputSwitch>;

export default meta;
type Story = StoryObj<typeof meta>;

const Controlled = (args: InputSwitchDrgProps) => {
  const [checked, setChecked] = useState(Boolean(args.checked));
  return <InputSwitch {...args} checked={checked} onChange={(event) => setChecked(Boolean(event.value))} />;
};

export const Primary: Story = {
  args: { checked: false },
  render: (args) => <Controlled {...args} />,
};

export const ComTitulo: Story = {
  args: { title: 'Notificações', checked: true },
  render: (args) => <Controlled {...args} />,
};

export const Arredondado: Story = {
  args: { variant: 'rounded', checked: true },
  render: (args) => <Controlled {...args} />,
  parameters: {
    docs: {
      description: {
        story: 'Variante <code>rounded</code>: mesmo tamanho e cores do <code>default</code>, em pílula e com a bolinha redonda.',
      },
    },
  },
};

export const ArredondadoDesabilitado: Story = {
  args: { ...Arredondado.args, disabled: true },
  render: Arredondado.render,
};

export const ToggleField: Story = {
  args: {
    variant: 'card',
    title: 'Dividir pagamento',
    description: 'Use mais de uma forma de pagamento nesta venda',
    checked: false,
  },
  render: (args) => (
    <div style={{ width: '28.75rem' }}>
      <Controlled {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Variante <code>card</code>. Clique em qualquer parte da caixa para alternar.',
      },
    },
  },
};

export const ToggleFieldLigado: Story = {
  args: { ...ToggleField.args, checked: true },
  render: ToggleField.render,
};

export const ToggleFieldDesabilitado: Story = {
  args: { ...ToggleField.args, disabled: true },
  render: ToggleField.render,
};

const SegmentedControlled = (args: InputSwitchDrgProps) => {
  const [value, setValue] = useState(args.value);
  return (
    <div style={{ width: '44rem', maxWidth: '100%' }}>
      <InputSwitch
        {...args}
        variant="segmented"
        value={value}
        onValueChange={(next) => {
          setValue(next);
          args.onValueChange?.(next);
        }}
      />
    </div>
  );
};

export const Segmentado: Story = {
  args: {
    options: [
      { label: 'Pessoa física', value: 'pf' },
      { label: 'Pessoa jurídica', value: 'pj' },
    ],
    value: 'pj',
  },
  render: (args) => <SegmentedControlled {...args} />,
  parameters: {
    docs: {
      description: {
        story:
          'Variante <code>segmented</code>: uma opção entre duas ou mais, com o destaque deslizando até a escolhida. Controle com <code>value</code> e <code>onValueChange</code>. Pelo teclado, Tab entra no grupo e as setas trocam a opção.',
      },
    },
  },
};

export const SegmentadoComTresOpcoes: Story = {
  args: {
    title: 'Modalidade de entrega',
    options: [
      { label: 'Retirar na loja', value: 'retirada' },
      { label: 'Entrega', value: 'entrega' },
      { label: 'Motoboy', value: 'motoboy' },
    ],
    value: 'retirada',
  },
  render: (args) => <SegmentedControlled {...args} />,
  parameters: {
    docs: {
      description: { story: 'Com <code>title</code>, o rótulo aparece acima, como nos outros campos.' },
    },
  },
};

export const SegmentadoComOpcaoDesabilitada: Story = {
  args: {
    options: [
      { label: 'PIX', value: 'pix' },
      { label: 'Cartão', value: 'cartao' },
      { label: 'Dinheiro', value: 'dinheiro' },
      { label: 'Convênio', value: 'convenio', disabled: true },
    ],
    value: 'pix',
  },
  render: (args) => <SegmentedControlled {...args} />,
  parameters: {
    docs: {
      description: { story: 'Uma opção com <code>disabled</code> fica apagada e as setas do teclado pulam por ela.' },
    },
  },
};

export const SegmentadoDesabilitado: Story = {
  args: {
    disabled: true,
    options: [
      { label: 'Pessoa física', value: 'pf' },
      { label: 'Pessoa jurídica', value: 'pj' },
    ],
    value: 'pf',
  },
  render: (args) => <SegmentedControlled {...args} />,
};

