import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { InputSwitch as PureInputSwitch } from "primereact/inputswitch";
import type { InputSwitchProps } from "../../../types/local__primereact/inputswitch/inputswitch";
import InputFieldWrapper from "../../Label/InputFieldWrapper";

export type InputSwitchVariant = "default" | "rounded" | "card" | "segmented";

export interface InputSwitchOption {
  label: ReactNode;
  value: string | number;
  disabled?: boolean;
}

export interface InputSwitchDrgProps extends Omit<InputSwitchProps, "checked"> {
  /** Valor do switch. Obrigatório no `default`, no `rounded` e no `card`; não é usado no `segmented`. */
  checked?: boolean;
  /** Rótulo. No `default` e no `rounded` fica acima do switch; no `card`, ao lado, como título. */
  title?: string;
  /**
   * Classe extra no título. No `default`, no `rounded` e no `segmented` vai no `label` (somada a `drg-label-input`);
   * no `card`, no título da caixa (somada a `drg-toggle-field__title`).
   */
  classNameTitle?: string;
  /** Texto de apoio abaixo do título. Usado só no `card`. */
  description?: string;
  /**
   * `default`: label acima do switch.
   * `rounded`: igual ao `default`, com o switch em pílula e a bolinha redonda.
   * `card`: caixa clicável com o switch à esquerda, título e descrição (Toggle Field, ex.: "Dividir pagamento").
   * `segmented`: uma opção entre duas ou mais (`options`), com o destaque deslizando até a escolhida
   * (ex.: "Pessoa física" / "Pessoa jurídica").
   * @default 'default'
   */
  variant?: InputSwitchVariant;
  /** Opções do `segmented`. */
  options?: InputSwitchOption[];
  /** Opção selecionada no `segmented` (o `value` de uma das `options`). */
  value?: string | number;
  /** Chamado ao escolher uma opção no `segmented`, com o `value` dela. */
  onValueChange?: (value: string | number) => void;
}

/**
 * @description
 * Componente InputSwitch baseado no PrimeReact.
 * Utilizado para alternar estados booleanos como
 * ativado/desativado ou ligado/desligado.
 *
 * Na variante `default`, adiciona um wrapper com label opcional,
 * exibido quando a propriedade `title` é informada.
 *
 * A variante `rounded` funciona como a `default`, com o switch em pílula.
 *
 * Na variante `card` (Toggle Field), a caixa inteira é o rótulo do switch:
 * clicar em qualquer parte alterna o valor. Ligado, a caixa fica azul.
 *
 * Na variante `segmented`, mostra as `options` lado a lado e o destaque branco
 * desliza até a escolhida. Funciona como um grupo de rádio: Tab entra no grupo
 * e as setas trocam a opção.
 *
 * Encapsula o componente `InputSwitch` do PrimeReact,
 * mantendo total compatibilidade com suas props originais.
 */
export const InputSwitch = ({
  title,
  classNameTitle,
  description,
  variant = "default",
  options = [],
  value,
  onValueChange,
  ...props
}: InputSwitchDrgProps) => {
  if (variant === "segmented") {
    const selectedIndex = options.findIndex((option) => option.value === value);
    // Sem opção escolhida, o Tab entra pela primeira opção habilitada.
    const tabStop = selectedIndex >= 0 ? selectedIndex : options.findIndex((option) => !option.disabled);

    // Setas, Home e End trocam a opção, pulando as desabilitadas.
    const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      const enabled = options.map((option, i) => (option.disabled ? -1 : i)).filter((i) => i >= 0);
      let next: number | undefined;
      if (step) next = enabled[(enabled.indexOf(index) + step + enabled.length) % enabled.length];
      if (event.key === "Home") next = enabled[0];
      if (event.key === "End") next = enabled[enabled.length - 1];
      if (next === undefined) return;

      event.preventDefault();
      onValueChange?.(options[next].value);
      const buttons = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("[role=radio]");
      buttons?.[next].focus();
    };

    const classes = ["drg-segmented", props.disabled ? "drg-segmented--disabled" : "", props.className]
      .filter(Boolean)
      .join(" ");
    const style = {
      ...props.style,
      "--drg-segmented-count": options.length,
      "--drg-segmented-index": selectedIndex,
    } as CSSProperties;

    return (
      <InputFieldWrapper title={title} classNameTitle={classNameTitle} name={props.name}>
        <div id={props.id} role="radiogroup" aria-label={title} className={classes} style={style}>
          {selectedIndex >= 0 && <span className="drg-segmented__indicator" aria-hidden="true" />}
          {options.map((option, index) => (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={index === selectedIndex}
              tabIndex={index === tabStop ? 0 : -1}
              disabled={props.disabled || option.disabled}
              className={`drg-segmented__option${index === selectedIndex ? " drg-segmented__option--selected" : ""}`}
              onClick={() => onValueChange?.(option.value)}
              onKeyDown={(event) => onKeyDown(event, index)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </InputFieldWrapper>
    );
  }

  if (variant === "card") {
    const classes = [
      "drg-toggle-field",
      props.checked ? "drg-toggle-field--checked" : "",
      props.disabled ? "drg-toggle-field--disabled" : "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <label className={classes}>
        <PureInputSwitch {...props} checked={props.checked ?? false} />
        <span className="drg-toggle-field__text">
          {title && <span className={["drg-toggle-field__title", classNameTitle].filter(Boolean).join(" ")}>{title}</span>}
          {description && <span className="drg-toggle-field__description">{description}</span>}
        </span>
      </label>
    );
  }

  const className = [variant === "rounded" ? "drg-inputswitch--rounded" : "", props.className]
    .filter(Boolean)
    .join(" ");

  return (
    <InputFieldWrapper title={title} classNameTitle={classNameTitle} name={props.name}>
      <PureInputSwitch {...props} className={className} checked={props.checked ?? false} />
    </InputFieldWrapper>
  );
};
