import { Radio } from "@mui/material"
import { CgClose } from "react-icons/cg"
import { DeleteAnswer, SurveyItem } from "./Survey.styles"
import SurveyInput from "./SurveyInput"

interface SurveyRadioProps {
  valueAnswer: string
  isOther?: boolean
  onAnswer: (e: React.ChangeEvent<HTMLInputElement>) => void
  onDelete: () => void
}

const SurveyRadio = ({
  valueAnswer,
  isOther = false,
  onAnswer,
  onDelete,
}: SurveyRadioProps) => {
  return (
    <SurveyItem>
      <Radio
        disabled={true}
        sx={{
          width: "30px",
          color: "#C5C5C5",
        }}
      />
      <SurveyInput
        value={isOther ? "Khác..." : valueAnswer}
        disabled={isOther}
        onChange={onAnswer}
      />
      <DeleteAnswer onClick={onDelete}>
        <CgClose color="#9F9A9A" fontSize={"20px"} />
      </DeleteAnswer>
    </SurveyItem>
  )
}

export default SurveyRadio
