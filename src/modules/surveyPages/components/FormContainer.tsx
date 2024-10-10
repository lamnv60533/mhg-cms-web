import { MenuItem, SelectChangeEvent } from "@mui/material"
import { useState } from "react"
import {
  FormContainerStyle,
  SurveyHead,
  SurveyList,
  SurveySelect,
  SurveyTitle,
} from "./Survey.styles"
import SurveyCheckbox from "./SurveyCheckbox"

const FormContainer = () => {
  const [age, setAge] = useState("")

  const handleChange = (event: SelectChangeEvent) => {
    setAge(event.target.value)
  }
  return (
    <FormContainerStyle>
      <SurveyHead>
        <SurveyTitle id="filled-basic" variant="filled" />
        <SurveySelect value={age} onChange={handleChange} defaultValue="10">
          <MenuItem value={10}>Radio</MenuItem>
          <MenuItem value={20}>Checkbox</MenuItem>
          <MenuItem value={30}>Multiple</MenuItem>
          <MenuItem value={40}>Image</MenuItem>
        </SurveySelect>
      </SurveyHead>
      <SurveyList>
        <SurveyCheckbox />
      </SurveyList>
    </FormContainerStyle>
  )
}

export default FormContainer
