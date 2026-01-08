import { useIntl } from "react-intl";
import { InputAnswer } from "./Survey.styles";
interface SurveyInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
}

const SurveyInput = ({
  value,
  onChange,
  placeholder = "survey.answer.placeholder",
  disabled = false,
  ...rest
}: SurveyInputProps) => {
  const message = useIntl();
  return (
    <InputAnswer
      placeholder={message.formatMessage({ id: placeholder })}
      value={value}
      onChange={onChange}
      id="filled-basic"
      variant="filled"
      disabled={disabled}
      {...rest}
    />
  );
};
export default SurveyInput;
