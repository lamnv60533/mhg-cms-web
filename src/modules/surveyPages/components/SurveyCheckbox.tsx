import { Checkbox, styled } from "@mui/material"
import { CgClose } from "react-icons/cg"
import { DeleteAnswer, InputAnswer, SurveyItem } from "./Survey.styles"

const SurveyCheckbox = () => {
  const CheckboxStyle = styled(Checkbox)({})
  return (
    <SurveyItem>
      <Checkbox
        sx={{
          width: "30px",
          color:"#C5C5C5"
        }}
      />
      <InputAnswer id="filled-basic" variant="filled" />
      <DeleteAnswer>
        <CgClose color="#9F9A9A" fontSize={"20px"} />
      </DeleteAnswer>
    </SurveyItem>
  )
}

export default SurveyCheckbox
