import { Checkbox } from "@mui/material"
import { CgClose } from "react-icons/cg"
import { DeleteAnswer, InputAnswer, SurveyItem } from "./Survey.styles"

const SurveyCheckbox = ({ valueAnswer, onAnswer, onDelete }) => {
  return (
    <SurveyItem>
      <Checkbox
        disabled
        sx={{
          width: "30px",
          color: "#C5C5C5",
        }}
      />
      <InputAnswer
        value={valueAnswer}
        onChange={onAnswer}
        id="filled-basic"
        variant="filled"
      />
      <DeleteAnswer onClick={onDelete}>
        <CgClose color="#9F9A9A" fontSize={"20px"} />
      </DeleteAnswer>
    </SurveyItem>
  )
}

export default SurveyCheckbox
