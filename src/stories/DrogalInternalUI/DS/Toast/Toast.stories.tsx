import { createContext, useContext, useMemo, useRef, type ReactNode } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { Toast as PureToast } from 'primereact/toast';

import '../../../../theme.css';
import source from './Toast.stories.tsx?raw';
import { Toast, type ToastMessage } from '../../../../components/Toast';
import { Button } from '../../../../components/Button';
import { sourceDocs } from '../../BalcaoVendas/shared/source';

const positions = ['top-left', 'top-center', 'top-right', 'center', 'bottom-left', 'bottom-center', 'bottom-right'] as const;

const meta = {
  title: 'Drogal Internal UI/DS/Toast',
  component: Toast,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `Aviso que aparece por cima da tela e some sozinho, conforme o "Venda/Toast" do Figma: só o texto, na cor do tipo, sem ícone e sem botão de fechar.

**Como usar:** coloque um \`<Toast ref={toast} />\` na tela e mostre cada aviso com \`toast.current?.show({ ... })\`.

**Opções de cada aviso** (o objeto passado no \`show\`, por isso não aparecem na tabela de props abaixo):

| Opção | O que faz |
| --- | --- |
| \`severity\` | Cor do aviso: \`'success'\`, \`'error'\`, \`'info'\` ou \`'warn'\` |
| \`summary\` | Texto do aviso |
| \`detail\` | Segunda linha, opcional |
| \`life\` | Tempo na tela, em milissegundos. Padrão: \`3000\` |
| \`sticky\` | \`true\` para não sumir sozinho; tire com \`clear()\` ou \`remove(aviso)\` |
`,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    position: {
      control: 'select',
      options: positions,
      description: 'Lado da tela em que os avisos aparecem',
      table: {
        type: { summary: positions.map((position) => `'${position}'`).join(' | ') },
        defaultValue: { summary: 'bottom-right' },
      },
    },
    ref: {
      control: false,
      description: 'Referência para chamar <code>show(aviso)</code>, <code>clear()</code>, <code>replace(aviso)</code> e <code>remove(aviso)</code>',
      table: { type: { summary: 'Ref<Toast>' } },
    },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

const CancelarNota = () => {
  const toast = useRef<PureToast>(null);

  const cancelar = () => {
    toast.current?.show({
      severity: 'success',
      summary: 'Cancelamento da nota 001284 confirmado pela SEFAZ.',
      life: 3000, // tempo na tela, em milissegundos (3000 é o padrão)
    });
  };

  return (
    <>
      <Toast ref={toast} />
      <Button label="Cancelar nota" onClick={cancelar} />
    </>
  );
};

export const Padrao: Story = {
  name: 'Padrão',
  render: () => <CancelarNota />,
  parameters: {
    docs: {
      description: {
        story:
          'Clique no botão: o aviso aparece no canto inferior direito, como no Figma, e some depois de 3 segundos. O tempo vem do <code>life</code> de cada aviso.',
      },
      ...sourceDocs(source, ['CancelarNota'], '<CancelarNota />'),
    },
  },
};

const TiposDeAviso = () => {
  const toast = useRef<PureToast>(null);

  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Toast ref={toast} />
      <Button
        label="Sucesso"
        severity="success"
        onClick={() => toast.current?.show({ severity: 'success', summary: 'Cancelamento da nota 001284 confirmado pela SEFAZ.' })}
      />
      <Button
        label="Informação"
        severity="info"
        onClick={() => toast.current?.show({ severity: 'info', summary: 'Atualizando a tabela de preços.' })}
      />
      <Button
        label="Aviso"
        severity="warning"
        onClick={() => toast.current?.show({ severity: 'warn', summary: 'Restam 2 unidades de Dipirona 500mg.' })}
      />
      <Button
        label="Erro"
        severity="danger"
        onClick={() => toast.current?.show({ severity: 'error', summary: 'Não foi possível cancelar a nota 001284. Veja o motivo da rejeição.' })}
      />
    </div>
  );
};

export const Severidades: Story = {
  render: () => <TiposDeAviso />,
  parameters: {
    docs: {
      description: {
        story:
          'A <code>severity</code> de cada aviso define a cor: <code>success</code>, <code>error</code> e <code>info</code> seguem o Figma; <code>warn</code> usa as cores do Tag de aviso. Vários avisos seguidos se empilham.',
      },
      ...sourceDocs(source, ['TiposDeAviso'], '<TiposDeAviso />'),
    },
  },
};

const AvisosNosCantos = () => {
  const toastTopo = useRef<PureToast>(null);
  const toastRodape = useRef<PureToast>(null);

  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Toast ref={toastTopo} position="top-center" />
      <Toast ref={toastRodape} position="bottom-left" />
      <Button
        label="Aviso no topo"
        outlined
        onClick={() => toastTopo.current?.show({ severity: 'info', summary: 'Aviso no topo, ao centro.' })}
      />
      <Button
        label="Aviso embaixo, à esquerda"
        outlined
        onClick={() => toastRodape.current?.show({ severity: 'info', summary: 'Aviso embaixo, à esquerda.' })}
      />
    </div>
  );
};

export const Lados: Story = {
  render: () => <AvisosNosCantos />,
  parameters: {
    docs: {
      description: {
        story:
          'O lado vem do <code>position</code> do Toast: <code>top-left</code>, <code>top-center</code>, <code>top-right</code>, <code>center</code>, <code>bottom-left</code>, <code>bottom-center</code> ou <code>bottom-right</code>. Ele vale para o Toast inteiro, então, para avisos em lados diferentes na mesma tela, use um Toast para cada lado.',
      },
      ...sourceDocs(source, ['AvisosNosCantos'], '<AvisosNosCantos />'),
    },
  },
};

const TempoDosAvisos = () => {
  const toast = useRef<PureToast>(null);

  return (
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <Toast ref={toast} />
      <Button
        label="Rápido (1,5s)"
        outlined
        onClick={() => toast.current?.show({ severity: 'success', summary: 'Item adicionado.', life: 1500 })}
      />
      <Button
        label="Longo (8s)"
        outlined
        onClick={() => toast.current?.show({ severity: 'warn', summary: 'Confira a receita antes de finalizar.', life: 8000 })}
      />
      <Button
        label="Fica até limpar"
        outlined
        onClick={() => toast.current?.show({ severity: 'error', summary: 'Sem conexão. As vendas ficam salvas até a conexão voltar.', sticky: true })}
      />
      <Button label="Limpar todos" text onClick={() => toast.current?.clear()} />
    </div>
  );
};

export const TempoNaTela: Story = {
  name: 'Tempo na tela',
  render: () => <TempoDosAvisos />,
  parameters: {
    docs: {
      description: {
        story:
          'O <code>life</code> vai em cada aviso, dentro do <code>show</code>, e não no <code>&lt;Toast&gt;</code>: é o tempo na tela em milissegundos (padrão 3000). Com <code>sticky: true</code> o aviso fica na tela; como não há botão de fechar, tire com <code>clear()</code> (todos) ou <code>remove(aviso)</code>.',
      },
      ...sourceDocs(source, ['TempoDosAvisos'], '<TempoDosAvisos />'),
    },
  },
};

/** O que o `useToast` devolve: mostrar um aviso e limpar todos. */
interface ToastContextValue {
  show: (aviso: ToastMessage | ToastMessage[]) => void;
  clear: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

/** Fica uma vez no topo do app: um único Toast para a aplicação inteira. */
const ToastProvider = ({ children }: { children: ReactNode }) => {
  const toast = useRef<PureToast>(null);

  const value = useMemo<ToastContextValue>(
    () => ({
      show: (aviso) => toast.current?.show(aviso),
      clear: () => toast.current?.clear(),
    }),
    [],
  );

  return (
    <ToastContext.Provider value={value}>
      <Toast ref={toast} />
      {children}
    </ToastContext.Provider>
  );
};

/** Em qualquer componente dentro do `ToastProvider`. */
const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast precisa estar dentro do ToastProvider.');
  return context;
};

/** Um componente qualquer da tela: não recebe ref nem props, só usa o hook. */
const BotaoCancelarNota = () => {
  const toast = useToast();

  return (
    <Button
      label="Cancelar nota"
      onClick={() => toast.show({ severity: 'success', summary: 'Cancelamento da nota 001284 confirmado pela SEFAZ.' })}
    />
  );
};

/** Outro componente, em outro lugar da tela, mostrando no mesmo Toast. */
const BotaoImprimir = () => {
  const toast = useToast();

  return (
    <Button
      label="Imprimir nota"
      outlined
      onClick={() => toast.show({ severity: 'error', summary: 'Falha ao imprimir. Verifique a impressora fiscal.', life: 5000 })}
    />
  );
};

/** Raiz do app (ex.: App.tsx ou main.tsx). */
const App = () => (
  <ToastProvider>
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <BotaoCancelarNota />
      <BotaoImprimir />
    </div>
  </ToastProvider>
);

export const ComProviderGlobal: Story = {
  name: 'Com Provider (global)',
  render: () => <App />,
  parameters: {
    docs: {
      description: {
        story:
          'Para não criar um Toast e um <code>ref</code> em cada tela: um <code>ToastProvider</code> no topo do app guarda um único Toast e o <code>useToast()</code> devolve <code>show</code> e <code>clear</code> para qualquer componente dentro dele. O Provider e o hook ficam no projeto (ex.: <code>src/providers/ToastProvider.tsx</code>), copiados deste exemplo.',
      },
      ...sourceDocs(
        source,
        ['ToastContextValue', 'ToastContext', 'ToastProvider', 'useToast', 'BotaoCancelarNota', 'BotaoImprimir', 'App'],
        '<App />',
      ),
    },
  },
};
