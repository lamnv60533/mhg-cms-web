import { QuestionEnum } from "@csm/constants/AppEnums";
import { Question } from "@csm/types/survey/SurveyType";
import { Box, Typography } from "@mui/material";
import { useSignal } from "@preact/signals-react";

const QuestionSelectCell = ({
  type,
  question,
}: {
  type: QuestionEnum;
  question: Question;
}) => {
  const selectedValue = useSignal<string[]>();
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
    if (type === QuestionEnum.SINGLE_CHOICE) {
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
        marginBottom: "20px",
      }}
    >
      <Typography
        color="rgba(0, 0, 0, 0.87)"
        fontSize={16}
        fontWeight={700}
        sx={{
          marginBottom: "10px",
        }}
      >
        {question.name}
      </Typography>
      <Box
        display="flex"
        flexDirection="column"
        alignItems="flex-start"
        width="100%"
        justifyContent="center"
      >
        {question.answers?.map((answer, index) => {
          const isSelected = selectedValue.value?.includes(answer);
          return (
            <Box
              key={index}
              sx={{
                cursor: "pointer",
                marginBottom: "10px",
              }}
              onClick={() => handleClickOption(answer)}
              width="100%"
              px={"20px"}
              py={"15px"}
              borderRadius={"6px"}
              bgcolor={isSelected ? "#EDF3FF" : "#F5F5F5"}
              border={`1px solid ${isSelected ? "#2C68DE" : "transparent"}`}
            >
              <Typography fontSize={16} fontWeight={500}>
                {answer}
              </Typography>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default QuestionSelectCell;
