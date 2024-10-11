import { Box, MenuItem, SelectChangeEvent } from "@mui/material"
import { DndProvider } from "react-dnd"
import { HTML5Backend } from "react-dnd-html5-backend"
import useSurvey from "../../../hooks/useSurvey"
import DraggableFormContainer from "./DraggableFormContainer"
import {
  SurveyHead,
  SurveyList,
  SurveySelect,
  SurveyTitle,
} from "./Survey.styles"
import SurveyAnswer from "./SurveyAnswer"
import SurveyCheckbox from "./SurveyCheckbox"
import SurveyFooter from "./SurveyFooter"
import SurveyImg from "./SurveyImg"
import SurveyOther from "./SurveyOther"
import SurveyRadio from "./SurveyRadio"
import AnswerIcon from "/src/assets/icon/answer_icon.svg"
import CameraIcon from "/src/assets/icon/camera_icon.svg"
import CheckBoxIcon from "/src/assets/icon/checkbox_icon.svg"
import RadioIcon from "/src/assets/icon/radio_icon.svg"

const optionSelect = [
  { value: "checkbox", label: "Nhiều lựa chọn", icon: CheckBoxIcon },
  { value: "radio", label: "Một lựa chọn", icon: RadioIcon },
  { value: "input", label: "Trả lời ngắn", icon: AnswerIcon },
  { value: "img", label: "Chụp hình", icon: CameraIcon },
]

const FormContainer = () => {
  const {
    surveyData,
    setSurveyData,
    handleChangeQuestion,
    handleChangeType,
    handleAddAnswer,
    handleChangeAnswer,
    handleAddQuestion,
    handleSubmit,
    handleDeleteAnswer,
    handleRequired,
    handleDeleteQuestion,
    handleCopyQuestion,
  } = useSurvey()

  const moveItem = (fromIndex, toIndex) => {
    const updatedItems = [...surveyData]
    const [movedItem] = updatedItems.splice(fromIndex, 1)
    updatedItems.splice(toIndex, 0, movedItem)
    setSurveyData(updatedItems)
  }

  const renderQuestion = ({ type, id, answerId, valueAnswer }) => {
    switch (type) {
      case "checkbox":
        return (
          <SurveyCheckbox
            valueAnswer={valueAnswer}
            onDelete={() => handleDeleteAnswer(id, answerId)}
            onAnswer={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChangeAnswer(e, id, answerId)
            }
          />
        )
      case "radio":
        return (
          <SurveyRadio
            valueAnswer={valueAnswer}
            onDelete={() => handleDeleteAnswer(id, answerId)}
            onAnswer={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChangeAnswer(e, id, answerId)
            }
          />
        )
      case "input":
        return (
          <SurveyAnswer
            valueAnswer={valueAnswer}
            onAnswer={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChangeAnswer(e, id, answerId)
            }
          />
        )
      case "img":
        return (
          <SurveyImg
            onAnswer={(e: SelectChangeEvent<string>) =>
              handleChangeAnswer(
                e as React.ChangeEvent<HTMLInputElement>,
                id,
                answerId
              )
            }
          />
        )
      default:
        return null
    }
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
                  variant="filled"
                  onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                    handleChangeQuestion(event, survey.id)
                  }
                />
                <SurveySelect
                  value={survey.type}
                  onChange={(event: SelectChangeEvent<string>) =>
                    handleChangeType(event, survey.id)
                  }
                  defaultValue="checkbox"
                >
                  {optionSelect.map((option) => (
                    <MenuItem
                      key={option.value}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                      }}
                      value={option.value}
                    >
                      <Box
                        component="img"
                        src={option.icon}
                        sx={{
                          width: "16px",
                          marginRight: "16px",
                          marginTop: "2px",
                        }}
                        alt=""
                      />
                      {option.label}
                    </MenuItem>
                  ))}
                </SurveySelect>
              </SurveyHead>
              <SurveyList>
                {survey.answers.map((answer, index) => (
                  <Box key={index}>
                    {renderQuestion({
                      type: survey.type,
                      id: survey.id,
                      answerId: index,
                      valueAnswer: answer.title,
                    })}
                  </Box>
                ))}
                {(survey.type === "checkbox" || survey.type === "radio") && (
                  <SurveyOther
                    type={survey.type}
                    onClick={() => handleAddAnswer(survey.id)}
                  />
                )}
              </SurveyList>
            </Box>
            <SurveyFooter
              onAddQuestion={() => handleAddQuestion(index)}
              onCopy={() => handleCopyQuestion(survey.id, index)}
              onDelete={() => handleDeleteQuestion(survey.id)}
              onRequired={(value: boolean) =>
                handleRequired({ id: survey.id, value })
              }
            />
          </DraggableFormContainer>
        ))}
      </Box>
    </DndProvider>
  )
}

export default FormContainer
