import { CheckBox } from "@mui/icons-material"
import { Button, Checkbox, FormControlLabel, styled, TextField } from "@mui/material"
import { CgClose } from "react-icons/cg"
import { SurveyItem } from "./Survey.styles"

const SurveyCheckbox = () => {
    const CheckboxStyle = styled(Checkbox)({})
  return (
    <SurveyItem>
       <Checkbox />
      <TextField id="filled-basic" variant="filled"/>
      <Button>
        <CgClose />
      </Button>
    </SurveyItem>
  )
}

export default SurveyCheckbox
