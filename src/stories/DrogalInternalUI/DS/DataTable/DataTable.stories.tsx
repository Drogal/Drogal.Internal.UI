import type { Meta, StoryObj } from '@storybook/react-vite';

import '../../../../theme.css'
import source from './DataTable.stories.tsx?raw';
import { sourceDocs } from '../../BalcaoVendas/shared/source';
import { DataTable } from '../../../../components/DataTable';
import { Column } from 'primereact/column';
import { useState } from 'react';
import { Button } from '../../../../components/Button';
import { InputNumber } from '../../../../components/Input/InputNumber';
import { Paginator } from '../../../../components/Paginator';
import { Tag } from '../../../../components/Tag';
import EnumIcons from '../../../../icons/EnumIcons';

// Sample data
const products = [
  { id: '1', code: 'P001', name: 'Bamboo Watch', category: 'Accessories', quantity: 24, price: 65 },
  { id: '2', code: 'P002', name: 'Black Watch', category: 'Accessories', quantity: 61, price: 72 },
  { id: '3', code: 'P003', name: 'Blue Band', category: 'Fitness', quantity: 2, price: 79 },
  { id: '4', code: 'P004', name: 'Blue T-Shirt', category: 'Clothing', quantity: 25, price: 29 },
  { id: '5', code: 'P005', name: 'Bracelet', category: 'Accessories', quantity: 73, price: 15 },
  { id: '6', code: 'P006', name: 'Brown Purse', category: 'Accessories', quantity: 0, price: 120 },
  { id: '7', code: 'P007', name: 'Chakra Bracelet', category: 'Accessories', quantity: 5, price: 32 },
  { id: '8', code: 'P008', name: 'Gaming Set', category: 'Electronics', quantity: 63, price: 299 },
  { id: '9', code: 'P009', name: 'Gold Phone Case', category: 'Accessories', quantity: 24, price: 24 },
  { id: '10', code: 'P010', name: 'Green Earbuds', category: 'Electronics', quantity: 23, price: 89 },
];

// const customers = [
//   { id: 1, name: 'Amy Elsner', country: 'USA', company: 'Benton', date: '2023-01-15', status: 'qualified' },
//   { id: 2, name: 'Anna Fali', country: 'Brazil', company: 'Acme Co', date: '2023-02-20', status: 'unqualified' },
//   { id: 3, name: 'Asiya Javayant', country: 'India', company: 'Tech Solutions', date: '2023-03-10', status: 'proposal' },
//   { id: 4, name: 'Bernardo Dominic', country: 'Spain', company: 'Digital Corp', date: '2023-04-05', status: 'negotiation' },
//   { id: 5, name: 'Elwin Sharvill', country: 'UK', company: 'Innovate Ltd', date: '2023-05-12', status: 'qualified' },
// ];


const meta = {
  title: 'Drogal Internal UI/DS/DataTable',
  component: DataTable,
  subcomponents: { Column },
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'object',
      description: 'An array of objects to display',
      table: {
        type: { summary: 'any[]' },
      }
    },
    dataKey: {
      control: 'text',
      description: 'Name of the field that uniquely identifies a record',
      table: {
        type: { summary: 'string' },
      },
    },
    paginator: {
      control: 'boolean',
      description: 'When specified as true, enables the pagination',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    rows: {
      control: 'number',
      description: 'Number of rows to display per page',
      table: {
        type: { summary: 'number' },
      },
    },
    first: {
      control: 'number',
      description: 'Index of the first row to be displayed',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
      },
    },
    totalRecords: {
      control: 'number',
      description: 'Number of total records, defaults to length of value when not defined',
      table: {
        type: { summary: 'number' },
      },
    },
    lazy: {
      control: 'boolean',
      description: 'Defines if data is loaded and interacted with in lazy manner',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    sortMode: {
      control: 'select',
      options: ['single', 'multiple'],
      description: 'Defines whether sorting works on single column or on multiple columns',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'single' },
      },
    },
    sortField: {
      control: 'text',
      description: 'Property name or a getter function of a row data used for sorting by default',
      table: {
        type: { summary: 'string' },
      },
    },
    sortOrder: {
      control: 'select',
      options: [1, -1, 0],
      description: 'Order to sort when default sorting is enabled (1 = asc, -1 = desc, 0 = none)',
      table: {
        type: { summary: 'number' },
      },
    },
    multiSortMeta: {
      control: 'object',
      description: 'An array of SortMeta objects to sort the data by default in multiple sort mode',
      table: {
        type: { summary: 'DataTableSortMeta[]' },
      },
    },
    filters: {
      control: 'object',
      description: 'An object to define filtering',
      table: {
        type: { summary: 'DataTableFilterMeta' },
      },
    },
    filterDisplay: {
      control: 'select',
      options: ['menu', 'row'],
      description: 'Layout of the filter elements',
      table: {
        type: { summary: 'string' },
      },
    },
    globalFilterFields: {
      control: 'object',
      description: 'An array of fields as string to use in global filtering',
      table: {
        type: { summary: 'string[]' },
      },
    },
    selection: {
      control: 'object',
      description: 'Selected row in single mode or an array of values in multiple mode',
      table: {
        type: { summary: 'any | any[]' },
      },
    },
    selectionMode: {
      control: 'select',
      options: ['single', 'multiple', 'checkbox', 'radiobutton'],
      description: 'Specifies the selection mode',
      table: {
        type: { summary: 'string' },
      },
    },
    metaKeySelection: {
      control: 'boolean',
      description: 'Defines whether metaKey is required for the selection',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    selectAll: {
      control: 'boolean',
      description: 'Whether all data is selected',
      table: {
        type: { summary: 'boolean' },
      },
    },
    rowHover: {
      control: 'boolean',
      description: 'When enabled, background of the rows change on hover',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    stripedRows: {
      control: 'boolean',
      description: 'Whether to display rows with alternating colors',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    showGridlines: {
      control: 'boolean',
      description: 'Whether to show grid lines between cells',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    headerVariant: {
      control: 'select',
      options: ['default', 'card'],
      description: 'Formato do cabeçalho. <code>card</code>: bloco de 40px com fundo cinza-azulado, cantos arredondados e sem linha embaixo, como nas listas de Clientes e de Notas fiscais.',
      table: {
        type: { summary: "'default' | 'card'" },
        defaultValue: { summary: 'default' },
      },
    },
    hideRowLines: {
      control: 'boolean',
      description: 'Tira as linhas entre as linhas da tabela e a linha abaixo do cabeçalho, que ganha fundo cinza-azulado. Não combine com <code>showGridlines</code>.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    size: {
      control: 'select',
      options: ['small', 'normal', 'large'],
      description: 'Defines the size of the table',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'normal' },
      },
    },
    tableStyle: {
      control: 'object',
      description: 'Inline style of the table element',
      table: {
        type: { summary: 'object' },
      },
    },
    tableClassName: {
      control: 'text',
      description: 'Style class of the table element',
      table: {
        type: { summary: 'string' },
      },
    },
    loading: {
      control: 'boolean',
      description: 'Displays a loader to indicate data load is in progress',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    emptyMessage: {
      control: 'text',
      description: 'Text to display when there is no data',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'No records found' },
      },
    },
    // responsive: {
    //   control: 'boolean',
    //   description: 'Defines if the table is responsive',
    //   table: {
    //     type: { summary: 'boolean' },
    //     defaultValue: { summary: 'false' },
    //   },
    // },
    resizableColumns: {
      control: 'boolean',
      description: 'When enabled, columns can be resized using drag and drop',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    columnResizeMode: {
      control: 'select',
      options: ['fit', 'expand'],
      description: 'Defines whether the overall table width changes on column resize',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'fit' },
      },
    },
    reorderableColumns: {
      control: 'boolean',
      description: 'When enabled, columns can be reordered using drag and drop',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    scrollable: {
      control: 'boolean',
      description: 'When specified, enables horizontal and/or vertical scrolling',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    scrollHeight: {
      control: 'text',
      description: 'Height of the scroll viewport',
      table: {
        type: { summary: 'string' },
      },
    },
    virtualScrollerOptions: {
      control: 'object',
      description: 'Options for virtual scrolling',
      table: {
        type: { summary: 'object' },
      },
    },
    frozenValue: {
      control: 'object',
      description: 'Items of the frozen part in scrollable DataTable',
      table: {
        type: { summary: 'any[]' },
      },
    },
    csvSeparator: {
      control: 'text',
      description: 'Character to use as the csv separator',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: ',' },
      },
    },
    exportFilename: {
      control: 'text',
      description: 'Name of the exported file',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'download' },
      },
    },
  },
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;


export const Primary: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    tableStyle: { minWidth: '50rem' },
  },
};

export const WithPagination: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    paginator: true,
    rows: 5,
    tableStyle: { minWidth: '50rem' },
  },
};

export const Sortable: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" sortable />
      <Column field="name" header="Name" sortable />
      <Column field="category" header="Category" sortable />
      <Column field="quantity" header="Quantity" sortable />
      <Column field="price" header="Price" sortable />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    tableStyle: { minWidth: '50rem' },
  },
};

export const Filterable: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" filter filterPlaceholder="Search" />
      <Column field="name" header="Name" filter filterPlaceholder="Search" />
      <Column field="category" header="Category" filter filterPlaceholder="Search" />
      <Column field="quantity" header="Quantity" filter filterPlaceholder="Search" />
      <Column field="price" header="Price" filter filterPlaceholder="Search" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    filterDisplay: 'row',
    tableStyle: { minWidth: '50rem' },
  },
};

export const SingleSelection: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    selectionMode: 'single',
    tableStyle: { minWidth: '50rem' },
  },
};

export const MultipleSelection: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} />
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    tableStyle: { minWidth: '50rem' },
  },
};

export const StripedRows: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    stripedRows: true,
    tableStyle: { minWidth: '50rem' },
  },
};

export const WithGridlines: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    showGridlines: true,
    tableStyle: { minWidth: '50rem' },
  },
};

export const RowHover: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    rowHover: true,
    tableStyle: { minWidth: '50rem' },
  },
};

export const SmallSize: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    size: 'small',
    tableStyle: { minWidth: '50rem' },
  },
};

export const LargeSize: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    size: 'large',
    tableStyle: { minWidth: '50rem' },
  },
};

export const Loading: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: [],
    loading: true,
    tableStyle: { minWidth: '50rem' },
  },
};

export const EmptyMessage: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: [],
    emptyMessage: 'No products found',
    tableStyle: { minWidth: '50rem' },
  },
};

export const Scrollable: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    scrollable: true,
    scrollHeight: '300px',
    tableStyle: { minWidth: '50rem' },
  },
};

export const ResizableColumns: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    resizableColumns: true,
    tableStyle: { minWidth: '50rem' },
  },
};

export const ReorderableColumns: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column field="code" header="Code" />
      <Column field="name" header="Name" />
      <Column field="category" header="Category" />
      <Column field="quantity" header="Quantity" />
      <Column field="price" header="Price" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    reorderableColumns: true,
    tableStyle: { minWidth: '50rem' },
  },
};

export const FullFeatured: Story = {
  render: (args) => (
    <DataTable {...args}>
      <Column selectionMode="multiple" headerStyle={{ width: '3rem' }} />
      <Column field="code" header="Code" sortable filter filterPlaceholder="Search" />
      <Column field="name" header="Name" sortable filter filterPlaceholder="Search" />
      <Column field="category" header="Category" sortable filter filterPlaceholder="Search" />
      <Column field="quantity" header="Quantity" sortable filter filterPlaceholder="Search" />
      <Column field="price" header="Price" sortable filter filterPlaceholder="Search" />
    </DataTable>
  ),
  args: {
    value: products,
    dataKey: 'id',
    paginator: true,
    rows: 5,
    rowHover: true,
    stripedRows: true,
    showGridlines: true,
    filterDisplay: 'row',
    tableStyle: { minWidth: '50rem' },
  },
};

/*
 * Receita das células do Sistema de Vendas (DataTable Cell Content no Figma).
 * Não são componentes: são templates `body` de cada Column, montados com o que a lib já tem.
 */
interface NotaFiscal {
  id: string;
  numero: string;
  serie: string;
  venda: string;
  status: 'Autorizada' | 'Cancelada' | 'Rejeitada';
  quantidade: number;
}

const NOTAS: NotaFiscal[] = [
  { id: '1', numero: '001284', serie: '001', venda: '008742', status: 'Autorizada', quantidade: 1 },
  { id: '2', numero: '001283', serie: '001', venda: '008741', status: 'Cancelada', quantidade: 2 },
  { id: '3', numero: '001282', serie: '001', venda: '008740', status: 'Rejeitada', quantidade: 1 },
];

const STATUS_SEVERITY = { Autorizada: 'success', Cancelada: 'secondary', Rejeitada: 'danger' } as const;

/** Texto em duas linhas: principal escuro e secundário cinza. */
const duasLinhas = (nota: NotaFiscal) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.125rem' }}>
    <span style={{ color: 'var(--gray-900)', fontWeight: 600 }}>
      {nota.numero} / {nota.serie}
    </span>
    <span style={{ color: '#898989', fontSize: '0.75rem' }}>Venda {nota.venda}</span>
  </div>
);

const status = (nota: NotaFiscal) => <Tag value={nota.status} severity={STATUS_SEVERITY[nota.status]} />;

/** Ações com botão só de ícone: sempre com aria-label. */
const acoes = (nota: NotaFiscal) => (
  <div style={{ display: 'flex', gap: '0.25rem' }}>
    <Button text rounded icon={`drg-icon ${EnumIcons.Outlined.visibility}`} aria-label={`Ver nota ${nota.numero}`} />
    <Button text rounded icon={`drg-icon ${EnumIcons.Outlined.delete}`} aria-label={`Excluir nota ${nota.numero}`} />
  </div>
);

const CelulasExample = () => {
  const [notas, setNotas] = useState(NOTAS);
  const [first, setFirst] = useState(0);

  const quantidade = (nota: NotaFiscal) => (
    <InputNumber
      compact
      min={1}
      value={nota.quantidade}
      aria-label={`Quantidade da nota ${nota.numero}`}
      onChange={(event) =>
        setNotas((current) => current.map((item) => (item.id === nota.id ? { ...item, quantidade: event.value ?? 1 } : item)))
      }
    />
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-end' }}>
      <DataTable value={notas} dataKey="id" style={{ width: '100%' }}>
        <Column header="Nota / Série" body={duasLinhas} />
        <Column header="Situação" body={status} />
        <Column header="Ações" body={acoes} />
        <Column header="Quantidade" body={quantidade} />
      </DataTable>
      <Paginator compact first={first} rows={10} totalRecords={1560} onPageChange={(event) => setFirst(event.first)} />
    </div>
  );
};

export const CelulasDoSistemaDeVendas: Story = {
  render: () => <CelulasExample />,
  args: { value: NOTAS },
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        story:
          'Receita das células do Sistema de Vendas, com templates <code>body</code>: texto em duas linhas, <code>Tag</code> de situação, botões só de ícone (com <code>aria-label</code>) e <code>InputNumber</code> compacto. Abaixo, o <code>Paginator</code> compacto.',
      },
    },
  },
};


const itensDaNota = [
  { id: '1', descricao: 'Produto 000123', quantidade: 10, valorUnitario: 'R$ 49,90', total: 'R$ 499,00' },
  { id: '2', descricao: 'Produto 000456', quantidade: 5, valorUnitario: 'R$ 89,90', total: 'R$ 449,50' },
  { id: '3', descricao: 'Produto 000789', quantidade: 2, valorUnitario: 'R$ 148,70', total: 'R$ 297,40' },
];

const ItensDaNota = () => (
  <DataTable value={itensDaNota} dataKey="id" size="small" hideRowLines tableStyle={{ minWidth: '44rem' }}>
    <Column field="descricao" header="Descrição" />
    <Column field="quantidade" header="Qtd." />
    <Column field="valorUnitario" header="Valor unit." />
    <Column field="total" header="Total" />
  </DataTable>
);

export const SemLinhas: Story = {
  name: 'Sem linhas entre os conteúdos',
  render: () => <ItensDaNota />,
  parameters: {
    docs: {
      description: {
        story:
          'Com <code>hideRowLines</code>, a tabela fica sem as linhas entre os conteúdos e o cabeçalho se destaca pelo fundo, como em "Itens da nota" no detalhe da nota fiscal (Figma, 4.2 · Notas fiscais - Consultar detalhes).',
      },
      ...sourceDocs(source, ['itensDaNota', 'ItensDaNota'], '<ItensDaNota />'),
    },
  },
};

const clientes = [
  { id: '1', nome: 'XV de Piracicaba S.A.F', cnpj: '48.845.115/0001-03', telefone: '(19) 98765-4321', cidade: 'Piracicaba / SP', ativo: true },
  { id: '2', nome: 'Farmácia Santa Luzia Ltda', cnpj: '12.345.678/0001-90', telefone: '(19) 3422-5100', cidade: 'Rio Claro / SP', ativo: true },
  { id: '3', nome: 'Clínica Vida & Saúde Ltda', cnpj: '07.654.321/0001-11', telefone: '(19) 3433-9090', cidade: 'Limeira / SP', ativo: false },
];

type Cliente = (typeof clientes)[number];

const ListaDeClientes = () => (
  <DataTable value={clientes} dataKey="id" headerVariant="card" tableStyle={{ minWidth: '50rem' }}>
    <Column
      header="Cliente"
      body={(cliente: Cliente) => (
        <div>
          <div style={{ fontWeight: 600 }}>{cliente.nome}</div>
          <small>CNPJ {cliente.cnpj}</small>
        </div>
      )}
    />
    <Column field="telefone" header="Telefone" />
    <Column field="cidade" header="Cidade / UF" />
    <Column
      header="Status"
      body={(cliente: Cliente) =>
        cliente.ativo ? <Tag value="Ativo" severity="success" /> : <Tag value="Inativo" severity="secondary" variant="subtle" />
      }
    />
  </DataTable>
);

export const CabecalhoCard: Story = {
  name: 'Cabeçalho card',
  render: () => <ListaDeClientes />,
  parameters: {
    docs: {
      description: {
        story:
          'Com <code>headerVariant="card"</code>, o cabeçalho vira um bloco de 40px com fundo <code>#F4F7FB</code>, cantos de 4px, sem linha embaixo e texto de 12px em <code>#5A707F</code>, como nas listas de Clientes e de Notas fiscais do Figma. As linhas da tabela não mudam; para tirá-las também, junte com <code>hideRowLines</code>.',
      },
      ...sourceDocs(source, ['clientes', 'Cliente', 'ListaDeClientes'], '<ListaDeClientes />'),
    },
  },
};
