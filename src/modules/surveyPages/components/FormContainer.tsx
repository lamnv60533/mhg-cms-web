import { QuestionEnum } from "@csm/constants/AppEnums";
import { Box, MenuItem, SelectChangeEvent } from "@mui/material";
import { useCallback, useMemo } from "react";
import {
  DragDropContext,
  Draggable,
  Droppable
} from "react-beautiful-dnd-next";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import DraggableAnswer from "./DraggableAnswer";
import {
  FormContainerStyle,
  InputLink,
  SurveyHead,
  SurveyList,
  SurveySelect,
  SurveyTitle
} from "./Survey.styles";
import SurveyAnswer from "./SurveyAnswer";
import SurveyCheckbox from "./SurveyCheckbox";
import SurveyFooter from "./SurveyFooter";
import SurveyImg from "./SurveyImg";
import SurveyOther from "./SurveyOther";
import SurveyRadio from "./SurveyRadio";
import SurveySingleImage from "./SurveySingleImage";
import AnswerIcon from "/src/assets/icon/answer_icon.svg";
import CameraIcon from "/src/assets/icon/camera_icon.svg";
import CheckBoxIcon from "/src/assets/icon/checkbox_icon.svg";
import DragIcon from "/src/assets/icon/drag.svg";
import PictureIcon from "/src/assets/icon/image.svg";
import RadioIcon from "/src/assets/icon/radio_icon.svg";

const optionSelect = [
  {
    value: QuestionEnum["MULTIPLE_CHOICE"],
    label: "Nhiều lựa chọn",
    icon: CheckBoxIcon
  },
  {
    value: QuestionEnum["SINGLE_CHOICE"],
    label: "Một lựa chọn",
    icon: RadioIcon
  },
  {
    value: QuestionEnum["SHORT_ANSWER"],
    label: "Trả lời ngắn",
    icon: AnswerIcon
  },
  { value: QuestionEnum["GET_PICTURE"], label: "Chụp hình", icon: CameraIcon },
  {
    value: QuestionEnum["SINGLE_CHOICE_IMAGE"],
    label: "Lựa chọn hình ảnh",
    icon: PictureIcon
  }
];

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
    handleChangeUrl,
    handleShowUrl
  } = props;

  const moveItem = useCallback(
    (fromIndex, toIndex) => {
      if (fromIndex === toIndex) return;

      setSurveyData((prevSurveyData) => {
        const updatedItems = [...prevSurveyData];
        const [movedItem] = updatedItems.splice(fromIndex, 1);
        updatedItems.splice(toIndex, 0, movedItem);
        return updatedItems;
      });
    },
    [setSurveyData]
  );

  const moveAnswer = useCallback(
    (surveyId, fromIndex, toIndex) => {
      setSurveyData((prevSurveyData) => {
        const updatedSurveyData = [...prevSurveyData];
        const surveyIndex = updatedSurveyData.findIndex(
          (survey) => survey.id === surveyId
        );
        if (surveyIndex === -1) return prevSurveyData;

        const updatedAnswers = [...updatedSurveyData[surveyIndex].answers];
        const [movedAnswer] = updatedAnswers.splice(fromIndex, 1);
        updatedAnswers.splice(toIndex, 0, movedAnswer);

        updatedSurveyData[surveyIndex].answers = updatedAnswers;
        return updatedSurveyData;
      });
    },
    [setSurveyData]
  );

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
        );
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
        );
      case QuestionEnum["SHORT_ANSWER"]:
        return <SurveyAnswer />;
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
        );
      case QuestionEnum["SINGLE_CHOICE_IMAGE"]:
        return (
          <SurveySingleImage
            isCrop
            valueAnswer={valueAnswer}
            onDelete={() =>
              isOther
                ? handleUpdateOtherAnswer(id, false)
                : handleDeleteAnswer(id, answerId)
            }
            onAnswer={(file: Blob) => handleChangeAnswer(file, id, answerId)}
          />
        );
      default:
        return null;
    }
  };

  const handleOnDragEnd = (result) => {
    if (!result.destination) return;
    moveItem(result.source.index, result.destination.index);
  };

  const renderedItems = useMemo(() => {
    return surveyData.map((survey, index) => (
      <Draggable
        key={survey.id}
        draggableId={survey.id ?? "survey" + index}
        index={index}
      >
        {(provided, snapshot) => (
          <Box ref={provided.innerRef} {...provided.draggableProps}>
            <FormContainerStyle>
              <Box
                component={"img"}
                src={DragIcon}
                alt={DragIcon}
                {...provided.dragHandleProps}
                sx={{
                  width: "20px",
                  height: "20px",
                  cursor: "grab",
                  position: "absolute",
                  top: "20px",
                  left: "50%",
                  transform: "translateX(-50%)"
                }}
              />
              <Box className="form-container">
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
                          alignItems: "center"
                        }}
                        value={option.value}
                      >
                        <Box
                          component="img"
                          src={option.icon}
                          sx={{
                            width: "16px",
                            marginRight: "16px",
                            marginTop: "2px"
                          }}
                          alt=""
                        />
                        {option.label}
                      </MenuItem>
                    ))}
                  </SurveySelect>
                </SurveyHead>
                {survey.showUrl && (
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    flexDirection={"column"}
                    gap={4}
                    m={"10px 0 15px"}
                  >
                    <InputLink
                      variant="filled"
                      label="Link URL Video"
                      value={survey.videoUrl}
                      onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                        handleChangeUrl(event, survey.id, "videoUrl")
                      }
                    />
                    <InputLink
                      variant="filled"
                      label="Link URL Thumbnail"
                      value={survey.thumbnailUrl}
                      onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
                        handleChangeUrl(event, survey.id, "thumbnailUrl")
                      }
                    />
                  </Box>
                )}
                {!snapshot.isDraggingOver ? (
                  <SurveyList>
                    {survey.answers.map((answer, index) => (
                      <DraggableAnswer
                        key={index}
                        index={index}
                        answer={{
                          type: survey.type,
                          id: survey.id,
                          answerId: index,
                          valueAnswer: answer,
                          isOther: answer?.isOther
                        }}
                        moveAnswer={(fromIndex, toIndex) =>
                          moveAnswer(survey.id, fromIndex, toIndex)
                        }
                        renderQuestion={renderQuestion}
                      />
                    ))}
                    {survey?.isOther && (
                      <Box>
                        {renderQuestion({
                          type: survey.type,
                          id: survey.id,
                          answerId: survey.answers.length,
                          valueAnswer: "",
                          isOther: survey?.isOther
                        })}
                      </Box>
                    )}
                    {[
                      QuestionEnum["SINGLE_CHOICE"],
                      QuestionEnum["MULTIPLE_CHOICE"],
                      QuestionEnum["SINGLE_CHOICE_IMAGE"]
                    ].includes(survey.type as QuestionEnum) && (
                      <SurveyOther
                        type={survey.type}
                        isOther={
                          survey.type === QuestionEnum["SINGLE_CHOICE_IMAGE"] ||
                          survey?.isOther
                        }
                        onClick={() => handleAddAnswer(survey.id)}
                        onOther={() => handleUpdateOtherAnswer(survey.id)}
                      />
                    )}
                  </SurveyList>
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100px"
                    }}
                  >
                    <HiOutlineDotsHorizontal
                      style={{
                        fontSize: "24px",
                        color: "#BDBDBD",
                        marginTop: "16px"
                      }}
                    />
                  </Box>
                )}
              </Box>
              <SurveyFooter
                showUrl={survey.showUrl}
                isRequired={survey.isRequired}
                onAddQuestion={() => handleAddQuestion(index)}
                onCopy={() => handleCopyQuestion(survey.id, index)}
                onDelete={() => {
                  if (surveyData.length === 1) return;
                  handleDeleteQuestion(survey.id);
                }}
                onRequired={(value: boolean) =>
                  handleRequired({ id: survey.id, value })
                }
                onShowUrl={() => {
                  handleShowUrl(survey.id);
                }}
              />
            </FormContainerStyle>
          </Box>
        )}
      </Draggable>
    ));
  }, [surveyData, moveItem]);

  return (
    <DndProvider backend={HTML5Backend}>
      <DragDropContext onDragEnd={handleOnDragEnd}>
        <Droppable droppableId="droppable">
          {(provided) => (
            <Box ref={provided.innerRef} {...provided.droppableProps}>
              <Box>{renderedItems}</Box>
              {provided.placeholder}
            </Box>
          )}
        </Droppable>
      </DragDropContext>
    </DndProvider>
  );
};

export default FormContainer;
