import { QuestionEnum } from "@csm/constants/AppEnums"
import { Box, MenuItem, SelectChangeEvent } from "@mui/material"
import { DndProvider } from "react-dnd"
import { HTML5Backend } from "react-dnd-html5-backend"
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
import DragIcon from "/src/assets/icon/drag.svg"
import RadioIcon from "/src/assets/icon/radio_icon.svg"

const optionSelect = [
  {
    value: QuestionEnum["MULTIPLE_CHOICE"],
    label: "Nhiều lựa chọn",
    icon: CheckBoxIcon,
  },
  {
    value: QuestionEnum["SINGLE_CHOICE"],
    label: "Một lựa chọn",
    icon: RadioIcon,
  },
  {
    value: QuestionEnum["SHORT_ANSWER"],
    label: "Trả lời ngắn",
    icon: AnswerIcon,
  },
  { value: QuestionEnum["GET_PICTURE"], label: "Chụp hình", icon: CameraIcon },
]

const FormContainer = (props) => {
  const {
    surveyData,
    setSurveyData,
    handleChangeQuestion,
    handleChangeType,
    handleAddAnswer,
    handleUpdateOtherAnswer,
    handleChangeAnswer,
    handleAddQuestion,
    handleDeleteAnswer,
    handleRequired,
    handleDeleteQuestion,
    handleCopyQuestion,
  } = props

  const moveItem = (fromIndex, toIndex) => {
    const updatedItems = [...surveyData]
    const [movedItem] = updatedItems.splice(fromIndex, 1)
    updatedItems.splice(toIndex, 0, movedItem)
    setSurveyData(updatedItems)
  }

  const renderQuestion = ({ type, id, answerId, valueAnswer, isOther }) => {
    switch (type) {
      case QuestionEnum["MULTIPLE_CHOICE"]:
        return (
          <SurveyCheckbox
            valueAnswer={valueAnswer}
            isOther={isOther}
            onDelete={() =>
              isOther
                ? handleUpdateOtherAnswer(id, false)
                : handleDeleteAnswer(id, answerId)
            }
            onAnswer={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChangeAnswer(e, id, answerId)
            }
          />
        )
      case QuestionEnum["SINGLE_CHOICE"]:
        return (
          <SurveyRadio
            valueAnswer={valueAnswer}
            isOther={isOther}
            onDelete={() =>
              isOther
                ? handleUpdateOtherAnswer(id, false)
                : handleDeleteAnswer(id, answerId)
            }
            onAnswer={(e: React.ChangeEvent<HTMLInputElement>) =>
              handleChangeAnswer(e, id, answerId)
            }
          />
        )
      case QuestionEnum["SHORT_ANSWER"]:
        return <SurveyAnswer />
      case QuestionEnum["GET_PICTURE"]:
        return (
          <SurveyImg
          valueAnswer={valueAnswer}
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
            {(dragRef) => (
              <>
                <Box>
                  <Box
                    component={"img"}
                    src={DragIcon}
                    alt={DragIcon}
                    ref={dragRef}
                    sx={{
                      width: "20px",
                      height: "20px",
                      cursor: "grab",
                      position: "absolute",
                      top: "20px",
                      left: "50%",
                      transform: "translateX(-50%)",
                    }}
                  />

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
                          valueAnswer: answer,
                          isOther: answer?.isOther,
                        })}
                      </Box>
                    ))}
                    {survey?.isOther && (
                      <Box>
                        {renderQuestion({
                          type: survey.type,
                          id: survey.id,
                          answerId: survey.answers.length,
                          valueAnswer: "",
                          isOther: survey?.isOther,
                        })}
                      </Box>
                    )}
                    {(survey.type === QuestionEnum["MULTIPLE_CHOICE"] ||
                      survey.type === QuestionEnum["SINGLE_CHOICE"]) && (
                      <SurveyOther
                        type={survey.type}
                        isOther={survey?.isOther}
                        onClick={() => handleAddAnswer(survey.id)}
                        onOther={() => handleUpdateOtherAnswer(survey.id)}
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
              </>
            )}
          </DraggableFormContainer>
        ))}
      </Box>
    </DndProvider>
  )
}

export default FormContainer
