import { Password as PureInputPassword } from "primereact/password";
import type { PasswordProps } from "../../../types/local__primereact/password/password";
import InputFieldWrapper from "../../Label/InputFieldWrapper";
import { useFieldMessage, type FieldMessageProps } from "../../Label/InputFieldWrapper/useFieldMessage";

interface ExtendedProps extends PasswordProps, FieldMessageProps {
  title: string;
  /** Classe extra no título (o `label`), somada a `drg-label-input`. Ex.: mudar cor, tamanho ou peso. */
  classNameTitle?: string;
}

/**
 * @description
 * Componente InputPassword baseado no PrimeReact.
 * Utilizado para entrada segura de senhas, com recursos
 * como máscara, feedback de força e alternância de visibilidade.
 *
 * Este componente adiciona um wrapper com label opcional,
 * exibido quando a propriedade `title` é informada.
 *
 * Encapsula o componente `Password` do PrimeReact,
 * mantendo total compatibilidade com suas props originais.
 */
export const InputPassword = ({ helpText, error, classNameTitle, ...props }: ExtendedProps) => {
  const field = useFieldMessage({ helpText, error, invalid: props.invalid, describedBy: props["aria-describedby"] });
  const { disabled } = props;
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
      <PureInputPassword {...props} disabled={disabled} variant={disabled ? 'filled' : props.variant}
        invalid={field.invalid}
        aria-describedby={field.describedBy}
      />
    </InputFieldWrapper>
  );
};
