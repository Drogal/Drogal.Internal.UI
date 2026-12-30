import type { Meta, StoryObj } from '@storybook/react-vite';

import '../../../../theme.css';
import { Message } from '../../../../components/Message';

const meta = {
  title: 'Drogal Internal UI/DS/Message',
  component: Message,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Mensagem de retorno em linha (sucesso, informação, aviso ou erro). Para o resultado de uma operação em destaque, como "Pagamento confirmado", use o <code>Result</code>, que é montado sobre este componente. Para um visual próprio, use <code>severity="clear"</code> com a <code>className</code> e o conteúdo como <code>children</code>.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Texto da mensagem',
      table: { type: { summary: 'ReactNode' } },
    },
    severity: {
      control: 'select',
      options: ['success', 'info', 'warn', 'error', 'secondary', 'contrast', 'clear'],
      description: 'Tipo da mensagem, que define cor e ícone. O <code>clear</code> vem sem cor, borda nem ícone, para estilizar pela <code>className</code>',
      table: { type: { summary: "'success' | 'info' | 'warn' | 'error' | 'secondary' | 'contrast' | 'clear'" } },
    },
    className: {
      control: 'text',
      description: 'Classe extra na mensagem. Com <code>severity="clear"</code>, define o visual',
      table: { type: { summary: 'string' } },
    },
    icon: {
      control: 'text',
      description: 'Classe do ícone, no lugar do ícone da severidade (ex.: <code>drg-outlined-info</code>)',
      table: { type: { summary: 'IconType' } },
    },
    children: {
      control: false,
      description: 'Conteúdo da mensagem. Usado só no <code>clear</code>, no lugar do <code>text</code>',
      table: { type: { summary: 'ReactNode' } },
    },
    content: {
      control: false,
      description: 'Conteúdo customizado, no lugar do ícone e do texto padrão',
      table: { type: { summary: 'ReactNode | (props) => ReactNode' } },
    },
  },
} satisfies Meta<typeof Message>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: { severity: 'success', text: 'Pagamento confirmado.' },
};

export const Info: Story = {
  args: { severity: 'info', text: 'Aguardando o cliente escanear o QR Code.' },
};

export const Warn: Story = {
  args: { severity: 'warn', text: 'Item com NCM inexistente.' },
};

export const ErrorMessage: Story = {
  name: 'Error',
  args: { severity: 'error', text: 'A operadora não autorizou a transação.' },
};

export const Clear: Story = {
  args: {
    severity: 'clear',
    className: 'bg-purple-100 text-purple-700',
    children: (
      <div>
        <strong>Aguardando o cliente</strong>
        <div>Peça para escanear o QR Code com o aplicativo do banco.</div>
      </div>
    ),
  },
  parameters: {
    docs: {
      description: {
        story:
          'Sem cor, borda nem ícone da lib: o visual vem da <code>className</code>, com as classes utilitárias ou com uma classe do projeto, e o conteúdo vem do <code>children</code>. Os filhos ficam lado a lado (flex); para texto com negrito ou link, coloque tudo dentro de um único elemento. Só o espaçamento, o raio e o tamanho do texto continuam os da mensagem, e também podem ser trocados.',
      },
    },
  },
};

export const TodasAsSeveridades: Story = {
  args: { text: 'Mensagem' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '28rem' }}>
      <Message severity="success" text="Pagamento confirmado." />
      <Message severity="info" text="Aguardando o cliente escanear o QR Code." />
      <Message severity="warn" text="Item com NCM inexistente." />
      <Message severity="error" text="A operadora não autorizou a transação." />
    </div>
  ),
};
