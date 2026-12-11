import { Tag as PureTag } from "primereact/tag";
import type { TagProps as PureTagProps } from "../../types/local__primereact/tag/tag";

export type TagVariant = "solid" | "subtle" | "strong" | "soft";

export interface TagProps extends PureTagProps {
  /**
   * `solid`: fundo na cor da severidade e texto branco (ex.: "Autorizada").
   * `subtle`: fundo claro e texto na cor da severidade (ex.: "Enviado", "Erro").
   * `strong`: como o `solid`, com as cores do "Venda/Badge" do Figma do Balcão (ex.: "Autorizada", "Cancelada", "PJ").
   * `soft`: como o `subtle`, com as cores do "Venda/Badge" do Figma do Balcão (ex.: "Aguardando pagamento", "PBM", "Inativo").
   * O `strong` e o `soft` usam as cores da paleta da lib (`var(--green-drg-600)`, `var(--yellow-100)`...).
   * @default 'solid'
   */
  variant?: TagVariant;
  /**
   * Cor de fundo própria (qualquer cor CSS, ex.: `#ede7f6` ou `var(--purple-100)`).
   * Vale por cima da `severity` e da `variant`.
   */
  backgroundColor?: string;
  /**
   * Cor do texto e do ícone (qualquer cor CSS, ex.: `#5e35b1` ou `var(--purple-700)`).
   * Vale por cima da `severity` e da `variant`.
   */
  textColor?: string;
}

/**
 * @description
 * Componente Tag baseado no PrimeReact.
 * Utilizado para exibir o status de um item, como a situação de uma nota
 * fiscal ou de um cliente, em tabelas, cabeçalhos e listas.
 *
 * Encapsula o componente `Tag` do PrimeReact, mantendo compatibilidade
 * com suas props originais, e acrescenta as variantes `subtle`, `strong` e `soft`.
 *
 * Para uma cor fora das severidades, use `backgroundColor` e `textColor`.
 */
export const Tag = ({ variant = "solid", backgroundColor, textColor, className, style, ...props }: TagProps) => {
  const classes = ["drg-tag", variant !== "solid" ? `drg-tag--${variant}` : "", className]
    .filter(Boolean)
    .join(" ");

  return <PureTag {...props} className={classes} style={{ backgroundColor, color: textColor, ...style }} />;
};
