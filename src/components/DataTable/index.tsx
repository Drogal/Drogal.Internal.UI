import { DataTable as PureDataTable, type DataTableValueArray } from "primereact/datatable";
import type { DataTableProps as PureDataTableProps } from "../../types/local__primereact/datatable/datatable";

export type DataTableHeaderVariant = "default" | "card";

export type DataTableProps<T extends DataTableValueArray> = PureDataTableProps<T> & {
  /**
   * Tira as linhas entre as linhas da tabela e a linha abaixo do cabeçalho,
   * que passa a se destacar pelo fundo cinza-azulado
   * (ex.: "Itens da nota" no detalhe da nota fiscal).
   * @default false
   */
  hideRowLines?: boolean;
  /**
   * `default`: cabeçalho do tema, branco com linha embaixo.
   * `card`: cabeçalho em bloco de 40px, com fundo cinza-azulado, cantos arredondados e sem linha,
   * como nas listas de Clientes e de Notas fiscais do Sistema de Vendas.
   * @default 'default'
   */
  headerVariant?: DataTableHeaderVariant;
};

/**
 * @description
 * Componente DataTable baseado no PrimeReact.
 * Utilizado para exibição de dados tabulares com suporte a
 * paginação, ordenação, filtros e seleção de linhas.
 *
 * Implementa tipagem genérica para garantir segurança de tipos
 * nas operações sobre os dados da tabela.
 *
 * Com `hideRowLines`, a tabela fica sem as linhas entre os conteúdos.
 * Com `headerVariant="card"`, o cabeçalho fica no formato do Figma do Sistema de Vendas.
 *
 * Encapsula o componente `DataTable` do PrimeReact,
 * mantendo total compatibilidade com suas props originais.
 */
export const DataTable = <T extends DataTableValueArray>({
  hideRowLines = false,
  headerVariant = "default",
  className,
  ...props
}: DataTableProps<T>) => {
  const classes = [
    hideRowLines ? "drg-datatable--no-row-lines" : "",
    headerVariant === "card" ? "drg-datatable--header-card" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <PureDataTable {...props} className={classes || undefined} />;
};
