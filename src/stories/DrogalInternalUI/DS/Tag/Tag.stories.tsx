import type { Meta, StoryObj } from '@storybook/react-vite';

import '../../../../theme.css';
import { Tag } from '../../../../components/Tag';

const severities = ['success', 'info', 'warning', 'danger', 'secondary'] as const;

const meta = {
  title: 'Drogal Internal UI/DS/Tag',
  component: Tag,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Exibe o status de um item (nota fiscal, cliente, arquivo). Duas variantes: <strong>solid</strong> (fundo na cor da severidade, texto branco) e <strong>subtle</strong> (fundo claro, texto na cor da severidade).',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'Texto exibido no tag',
      table: { type: { summary: 'ReactNode' } },
    },
    severity: {
      control: 'select',
      options: [undefined, ...severities],
      description: 'Cor do tag. Sem severidade, usa a cor primária.',
      table: { type: { summary: "'success' | 'info' | 'warning' | 'danger' | 'secondary'" } },
    },
    variant: {
      control: 'select',
      options: ['solid', 'subtle', 'strong', 'soft'],
      description: 'Variante visual. <code>strong</code> e <code>soft</code> seguem o "Venda/Badge" do Figma do Balcão, com as cores da paleta da lib.',
      table: {
        type: { summary: "'solid' | 'subtle' | 'strong' | 'soft'" },
        defaultValue: { summary: 'solid' },
      },
    },
    rounded: {
      control: 'boolean',
      description: 'Cantos totalmente arredondados',
      table: { type: { summary: 'boolean' }, defaultValue: { summary: 'false' } },
    },
    icon: {
      control: 'text',
      description: 'Classe do ícone exibido antes do texto',
      table: { type: { summary: 'string' } },
    },
    backgroundColor: {
      control: 'color',
      description: 'Cor de fundo própria. Vale por cima da severidade e da variante.',
      table: { type: { summary: 'string' } },
    },
    textColor: {
      control: 'color',
      description: 'Cor do texto e do ícone. Vale por cima da severidade e da variante.',
      table: { type: { summary: 'string' } },
    },
    className: {
      control: 'text',
      description: 'Classe extra, somada a <code>drg-tag</code>',
      table: { type: { summary: 'string' } },
    },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {
  args: {
    value: 'Autorizada',
    severity: 'success',
    variant: 'solid',
  },
  parameters: {
    docs: {
      description: {
        story: 'Variante padrão. Usada em status de destaque, como "Autorizada" na nota fiscal e "Ativo" no cliente.',
      },
    },
  },
};

export const Subtle: Story = {
  args: {
    value: 'Enviado',
    severity: 'success',
    variant: 'subtle',
  },
  parameters: {
    docs: {
      description: {
        story: 'Fundo claro e texto colorido. Usada em status secundários, como "Enviado" e "Erro" no envio de arquivos.',
      },
    },
  },
};

export const TodasAsSeveridades: Story = {
  args: { value: 'Tag' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {(['solid', 'subtle'] as const).map((variant) => (
        <div key={variant} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Tag value="Padrão" variant={variant} />
          {severities.map((severity) => (
            <Tag key={severity} value={severity} severity={severity} variant={variant} />
          ))}
        </div>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'As duas variantes em todas as severidades. Na linha de cima, <code>solid</code>; na de baixo, <code>subtle</code>.',
      },
    },
  },
};

export const ExemplosDoSistemaDeVendas: Story = {
  args: { value: 'Tag' },
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
      <Tag value="Autorizada" severity="success" />
      <Tag value="Ativo" severity="success" />
      <Tag value="Enviado" severity="success" variant="subtle" />
      <Tag value="Erro" severity="danger" variant="subtle" />
      <Tag value="62%" severity="secondary" variant="subtle" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Os tags como aparecem nas telas do Sistema de Vendas: nota fiscal, cliente e envio de arquivo.',
      },
    },
  },
};

export const CorPersonalizada: Story = {
  args: {
    value: 'Promoção',
    backgroundColor: '#ede7f6',
    textColor: '#5e35b1',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Para uma cor que não está nas severidades, use <code>backgroundColor</code> e <code>textColor</code>. Aceitam qualquer cor CSS e valem por cima da <code>severity</code> e da <code>variant</code>.',
      },
    },
  },
};

export const CorComVariaveisDoTema: Story = {
  args: { value: 'Tag' },
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
      <Tag value="Promoção" backgroundColor="var(--purple-100)" textColor="var(--purple-700)" />
      <Tag value="Genérico" backgroundColor="var(--teal-100)" textColor="var(--teal-700)" />
      <Tag value="Controlado" backgroundColor="var(--pink-500)" textColor="#ffffff" icon="drg-icon drg-outlined-medication" />
      <Tag value="Só o texto" severity="secondary" variant="subtle" textColor="var(--indigo-600)" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'As variáveis de cor do tema (<code>var(--purple-100)</code>, <code>var(--teal-700)</code>...) também funcionam. Dá para trocar só uma das cores: no último, o fundo continua o da severidade e só o texto muda. O ícone acompanha o <code>textColor</code>.',
      },
    },
  },
};

export const ComClassName: Story = {
  args: { value: 'Tag' },
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
      <style>{`
        .p-tag.drg-tag.tag-destaque {
          text-transform: uppercase;
          letter-spacing: 0.04em;
          border: 1px dashed currentColor;
        }
      `}</style>
      <Tag value="Novo" severity="info" variant="subtle" className="tag-destaque" />
      <Tag value="Promoção" backgroundColor="#ede7f6" textColor="#5e35b1" className="tag-destaque" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'O <code>className</code> é somado a <code>drg-tag</code>. Use para ajustes além da cor (borda, caixa alta, espaçamento). No CSS, escreva o seletor como <code>.p-tag.drg-tag.sua-classe</code> para ganhar das regras do tema. Para cor, prefira <code>backgroundColor</code> e <code>textColor</code>, que não dependem de seletor.',
      },
    },
  },
};

export const VariantesDoBalcao: Story = {
  name: 'Variantes do Balcão (strong e soft)',
  args: { value: 'Tag' },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {(['strong', 'soft'] as const).map((variant) => (
        <div key={variant} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <Tag value="Padrão" variant={variant} />
          {severities.map((severity) => (
            <Tag key={severity} value={severity} severity={severity} variant={variant} />
          ))}
        </div>
      ))}
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'As cores do "Venda/Badge" do Figma do Balcão, trocadas pela cor mais próxima da paleta da lib. Na linha de cima, <code>strong</code> (fundo forte, texto branco); na de baixo, <code>soft</code> (fundo claro, texto escuro).',
      },
    },
  },
};

export const ExemplosDoBalcao: Story = {
  name: 'Exemplos do Balcão',
  args: { value: 'Tag' },
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
      <Tag value="Autorizada" severity="success" variant="strong" />
      <Tag value="Cancelada" severity="danger" variant="strong" />
      <Tag value="PJ" severity="secondary" variant="strong" />
      <Tag value="Autorizada" severity="success" variant="soft" />
      <Tag value="Aguardando pagamento" severity="warning" variant="soft" />
      <Tag value="PBM" severity="info" variant="soft" />
      <Tag value="Rejeitada" severity="danger" variant="soft" />
      <Tag value="Inativo" severity="secondary" variant="soft" />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'Os tags como aparecem nas telas do Figma do Balcão: nota autorizada e cancelada, cliente PJ, pagamento pendente, convênio PBM e cliente inativo.',
      },
    },
  },
};
