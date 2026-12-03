import type { CSSProperties } from "react";
import { Calendar as PureCalendar } from "primereact/calendar";
import type { CalendarProps } from "../../../types/local__primereact/calendar/calendar";
import InputFieldWrapper from "../../Label/InputFieldWrapper";
import { useFieldMessage, type FieldMessageProps } from "../../Label/InputFieldWrapper/useFieldMessage";

interface ExtendedProps extends CalendarProps, FieldMessageProps {
  title: string;
  /** Classe extra no título (o `label`), somada a `drg-label-input`. Ex.: mudar cor, tamanho ou peso. */
  classNameTitle?: string;
  /**
   * Cor de fundo do campo (qualquer cor CSS, ex.: `#F4F7FB` ou `var(--blue-50)`).
   * A borda fica da mesma cor e só aparece no foco e no erro, como nos filtros do Figma do Balcão.
   */
  backgroundColor?: string;
}

/**
 * @description
 * Componente Calendar baseado no PrimeReact.
 * Utilizado para seleção de datas, horários ou intervalos,
 * oferecendo suporte a diferentes formatos e modos de exibição.
 *
 * Encapsula o componente `Calendar` do PrimeReact,
 * mantendo total compatibilidade com suas props originais.
 * Para o campo com cor de fundo, use `backgroundColor`.
 * O `className` vai na caixa do Calendar, somado às classes da lib, e o `inputClassName` vai direto no campo.
 */
export const Calendar = ({ helpText, error, classNameTitle, backgroundColor, className, style, ...props }: ExtendedProps) => {
  // O Calendar do PrimeReact não repassa aria-describedby ao input interno; só o invalid é ligado.
  const field = useFieldMessage({ helpText, error, invalid: props.invalid });
  const { disabled } = props;
  const classes = [backgroundColor ? "drg-calendar--background" : "", className].filter(Boolean).join(" ");
  const calendarStyle = { "--drg-calendar-bg": backgroundColor, ...style } as CSSProperties;
  return (
    <InputFieldWrapper
      title={props.title}
      classNameTitle={classNameTitle}
      name={props.name}
      required={props.required}
      helpText={helpText}
      error={error}
      messageId={field.messageId}
    >
      <PureCalendar {...props} className={classes || undefined} style={calendarStyle}
        disabled={disabled} variant={disabled ? 'filled' : props.variant}
        invalid={field.invalid}
      />
    </InputFieldWrapper>
  );
};
