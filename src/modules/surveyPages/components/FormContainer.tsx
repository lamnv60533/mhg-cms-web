import { Box, Button, MenuItem, SelectChangeEvent } from "@mui/material"
import { useState } from "react"
import { DndProvider } from "react-dnd"
import { HTML5Backend } from "react-dnd-html5-backend"
import { v4 as uuidv4 } from "uuid"
import DraggableFormContainer from "./DraggableFormContainer"
import {
  SurveyHead,
  SurveyList,
  SurveySelect,
  SurveyTitle,
} from "./Survey.styles"
import SurveyCheckbox from "./SurveyCheckbox"
import SurveyRadio from "./SurveyRadio"
import SurveyFooter from "./SurveyFooter"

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

const answerTemplate = {
  title: "Đáp án 1",
  checked: false,
}

const FormContainer = () => {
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
  const handleAddAnswer = (id: string) => {
    setSurveyData((prev) => {
      return prev.map((survey) =>
        survey.id === id
          ? {
              ...survey,
              answers: [...survey.answers, { ...answerTemplate }],
            }
          : survey
      )
    })
  }

  const moveItem = (fromIndex, toIndex) => {
    const updatedItems = [...surveyData]
    const [movedItem] = updatedItems.splice(fromIndex, 1)
    updatedItems.splice(toIndex, 0, movedItem)
    setSurveyData(updatedItems)
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <Box>
        {surveyData.map((survey, index) => (
          <DraggableFormContainer
            key={survey.id}
            item={survey}
            index={index}
            moveItem={moveItem}
          >
            <Box>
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
                </SurveySelect>
              </SurveyHead>
              <SurveyList>
                {survey.answers.map((answer, index) => (
                  <Box key={index}>{renderQuestion(survey.type)}</Box>
                ))}
                <Button onClick={() => handleAddAnswer(survey.id)}>
                  Thêm lựa chọn
                </Button>
              </SurveyList>
            </Box>
            <SurveyFooter />
          </DraggableFormContainer>
        ))}
        <Button onClick={handleAddQuestion}>Add</Button>
      </Box>
    </DndProvider>
  )
}

export default FormContainer
