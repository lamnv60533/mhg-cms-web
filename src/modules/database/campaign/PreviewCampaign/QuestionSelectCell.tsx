import { QuestionEnum } from "@csm/constants/AppEnums";
import { Question } from "@csm/types/survey/SurveyType";
import { CameraAlt } from "@mui/icons-material";
import { Box, TextField, Typography } from "@mui/material";
import { useSignal } from "@preact/signals-react";
import ReactPlayer from "react-player";
import { getThumbnailImg } from "../../../../utils/helper";

const QuestionSelectCell = ({
  type,
  question
}: {
  type: QuestionEnum;
  question: Question;
}) => {
  const selectedValue = useSignal<string[]>();
  const isTypeImage = type === QuestionEnum.SINGLE_CHOICE_IMAGE;
  const isCaptureImage = type === QuestionEnum.GET_PICTURE;
  const handleClickOption = (value: string) => {
    if (type === QuestionEnum.MULTIPLE_CHOICE) {
      if (selectedValue.value?.includes(value)) {
        selectedValue.value = selectedValue.value.filter(
          (item) => item !== value
        );
      } else {
        selectedValue.value = [...(selectedValue.value || []), value];
      }
      return;
    }
    if (
      type === QuestionEnum.SINGLE_CHOICE ||
      type === QuestionEnum.SINGLE_CHOICE_IMAGE
    ) {
      selectedValue.value = [value];
    }
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="flex-start"
      justifyContent="center"
      sx={{
        marginBottom: "20px"
      }}
    >
      <Typography
        color="rgba(0, 0, 0, 0.87)"
        fontSize={16}
        fontWeight={700}
        sx={{
          marginBottom: "10px"
        }}
      >
        {question.name}
      </Typography>
      {question?.video_url && (
        <Box my={4} borderRadius="6px" overflow="hidden">
          <ReactPlayer
            controls={false}
            width={445}
            height={241}
            light={
              question?.video_thumnail_url ??
              getThumbnailImg(question.video_url)
            }
            url={question.video_url}
          />
        </Box>
      )}
      <Box
        display="flex"
        flexDirection={isTypeImage ? "row" : "column"}
        gap={isTypeImage ? "10px" : "0"}
        alignItems="flex-start"
        width="100%"
        justifyContent="center"
      >
        {question.answers?.map((answer, index) => {
          const isSelected = selectedValue.value?.includes(answer);
          return type === QuestionEnum.SHORT_ANSWER ? (
            <TextField minRows={2} multiline fullWidth />
          ) : (
            <Box
              key={index}
              sx={{
                cursor: "pointer",
                marginBottom: "10px",
                "& .question-img": {
                  width: "100%",
                  height: "100%",
                  objectFit: "contain"
                }
              }}
              onClick={() => handleClickOption(answer)}
              width={isTypeImage ? "calc(50% - 10px)" : "100%"}
              height={isTypeImage ? "160px" : "auto"}
              px={"20px"}
              py={"15px"}
              borderRadius={"6px"}
              bgcolor={isSelected ? "#EDF3FF" : "#F5F5F5"}
              border={`1px solid ${isSelected ? "#2C68DE" : "transparent"}`}
            >
              {isTypeImage ? (
                <img
                  src={answer}
                  alt=""
                  loading="lazy"
                  className="question-img"
                />
              ) : isCaptureImage ? (
                <Box
                  display="flex"
                  justifyContent={"center"}
                  alignItems="center"
                >
                  <CameraAlt />
                </Box>
              ) : (
                <Typography fontSize={16} fontWeight={500}>
                  {answer}
                </Typography>
              )}
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default QuestionSelectCell;
