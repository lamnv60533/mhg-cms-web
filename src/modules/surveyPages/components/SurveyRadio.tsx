import { Button, Radio, TextField } from "@mui/material"
import { CgClose } from "react-icons/cg"
import { SurveyItem } from "./Survey.styles"

const SurveyRadio = () => {
  return (
    <SurveyItem>
      <Radio />
      <TextField id="filled-basic" variant="filled" />
      <Button>
        <CgClose />
      </Button>
    </SurveyItem>
  )
}

export default SurveyRadio
