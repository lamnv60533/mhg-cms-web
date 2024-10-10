import { Box, Button, MenuItem, SelectChangeEvent } from "@mui/material"
import { useState } from "react"
import { v4 as uuidv4 } from "uuid"
import {
  FormContainerStyle,
  SurveyHead,
  SurveyList,
  SurveySelect,
  SurveyTitle,
} from "./Survey.styles"
import SurveyCheckbox from "./SurveyCheckbox"
import SurveyRadio from "./SurveyRadio"

const FormContainer = () => {
  const surveyTemplate = {
    question: "Câu hỏi 1",
    type: "checkbox",
    answers: [
      {
        title: "Đáp án 1",
        checked: false,
      },
    ],
  }
  const [surveyData, setSurveyData] = useState([
    { ...surveyTemplate, id: uuidv4() },
  ])

  const handleChange = (event: SelectChangeEvent<string>, id: string) => {
    setSurveyData((prev) => {
      return prev.map((survey) =>
        survey.id === id
          ? { ...survey, type: event.target.value as string }
          : survey
      )
    })
  }
  const handleAddQuestion = () => {
    setSurveyData((prev) => {
      return [...prev, { ...surveyTemplate, id: uuidv4() }]
    })
  }
  const renderQuestion = (type: string) => {
    switch (type) {
      case "checkbox":
        return <SurveyCheckbox />
      case "radio":
        return <SurveyRadio />
      default:
        return null
    }
  }
  return (
    <Box>
      {surveyData.map((survey, index) => (
        <FormContainerStyle>
          <Box key={survey.id}>
            <SurveyHead>
              <SurveyTitle
                value={survey?.question}
                id="filled-basic"
                variant="filled"
              />
              <SurveySelect
                value={survey.type}
                onChange={(event: SelectChangeEvent<string>) =>
                  handleChange(event, survey.id)
                }
                defaultValue="checkbox"
              >
                <MenuItem value={"checkbox"}>Checkbox</MenuItem>
                <MenuItem value={"radio"}>Radio</MenuItem>
                {/* <MenuItem value={"input"}>Input</MenuItem>
                <MenuItem value={"img"}>Image</MenuItem> */}
              </SurveySelect>
            </SurveyHead>
            <SurveyList>{renderQuestion(survey?.type)}</SurveyList>
          </Box>
        </FormContainerStyle>
      ))}
      <Button onClick={handleAddQuestion}>Add</Button>
    </Box>
  )
}

export default FormContainer
