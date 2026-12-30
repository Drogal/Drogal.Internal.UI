import type { ReactNode } from "react";
import { Message as PureMessage } from "primereact/message";
import type { MessageProps as PureMessageProps } from "../../types/local__primereact/message/message";

export interface MessageProps extends Omit<PureMessageProps, "severity" | "children"> {
  /**
   * Tipo da mensagem, que define cor e ícone.
   * `clear`: sem cor, borda nem ícone da lib. Defina o visual pela `className` e o conteúdo pelo `children`.
   * @default 'info'
   */
  severity?: PureMessageProps["severity"] | "clear";
  /** Conteúdo da mensagem. Usado só no `clear`, no lugar do `text`. */
  children?: ReactNode;
}

/**
 * @description
 * Componente Message baseado no PrimeReact.
 * Utilizado para exibir mensagens de retorno em linha, como sucesso,
 * aviso ou erro, junto do conteúdo a que se referem.
 *
 * Também é a base do `Result` (resultado de pagamento, rejeição da SEFAZ),
 * que usa o `content` para montar o layout centralizado.
 *
 * Para um visual fora das severidades, use `severity="clear"` com a `className`
 * e passe o conteúdo como `children`.
 *
 * Encapsula o componente `Message` do PrimeReact,
 * mantendo total compatibilidade com suas props originais.
 */
export const Message = ({ children, ...props }: MessageProps) => {
  // O PrimeReact não conhece o "clear" (só aplica a classe, sem cor nem ícone) e ignora o `children`.
  const content = props.severity === "clear" && children ? children : props.content;

  return <PureMessage {...(props as PureMessageProps)} content={content} />;
};
