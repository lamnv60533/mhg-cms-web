import { Radio, TextField } from "@mui/material"
import { CgClose } from "react-icons/cg"
import { DeleteAnswer, SurveyItem } from "./Survey.styles"

const SurveyRadio = () => {
  return (
    <SurveyItem>
      <Radio
        sx={{
          width: "30px",
          color: "#C5C5C5",
        }}
      />
      <TextField id="filled-basic" variant="filled" />
      <DeleteAnswer>
        <CgClose color="#9F9A9A" fontSize={"20px"} />
      </DeleteAnswer>
    </SurveyItem>
  )
}

export default SurveyRadio
