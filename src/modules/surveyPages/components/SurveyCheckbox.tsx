import { Checkbox } from "@mui/material"
import { CgClose } from "react-icons/cg"
import { DeleteAnswer, SurveyItem } from "./Survey.styles"
import SurveyInput from "./SurveyInput"

interface SurveyCheckboxProps {
  valueAnswer: string
  onAnswer: (e: React.ChangeEvent<HTMLInputElement>) => void
  onDelete: () => void
  isOther?: boolean
}

const SurveyCheckbox = ({
  valueAnswer,
  onAnswer,
  onDelete,
  isOther = false,
}) => {
  return (
    <SurveyItem>
      <Checkbox
        disabled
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

export default SurveyCheckbox
