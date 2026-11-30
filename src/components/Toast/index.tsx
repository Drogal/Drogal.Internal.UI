import type { Ref } from "react";
import { Toast as PureToast } from "primereact/toast";
import type { ToastMessage, ToastProps as PureToastProps } from "../../types/local__primereact/toast/toast";

export type { ToastMessage };

export interface ToastProps extends PureToastProps {
  /** Referência ao Toast, para mostrar os avisos (`show`) e limpar (`clear`). */
  ref?: Ref<PureToast>;
}

/**
 * @description
 * Componente Toast baseado no PrimeReact.
 * Aviso que aparece por cima da tela e some sozinho (3 segundos por padrão),
 * como "Cancelamento da nota 001284 confirmado pela SEFAZ.".
 * Segue o "Venda/Toast" do Figma: só o texto, na cor do tipo, sem ícone e sem botão de fechar.
 *
 * Coloque um `<Toast ref={toast} />` na tela e chame
 * `toast.current?.show({ severity: 'success', summary: 'Texto do aviso' })`.
 * O tempo na tela é o `life` de cada aviso, em milissegundos (padrão 3000), passado no `show`.
 * O lado da tela vem de `position` (canto inferior direito por padrão);
 * para avisos em lados diferentes, use um Toast para cada lado.
 *
 * Encapsula o componente `Toast` do PrimeReact,
 * mantendo compatibilidade com suas props originais.
 */
export const Toast = ({ position = "bottom-right", className, ref, ...props }: ToastProps) => {
  const classes = ["drg-toast", className].filter(Boolean).join(" ");

  return <PureToast {...props} ref={ref} position={position} className={classes} />;
};
