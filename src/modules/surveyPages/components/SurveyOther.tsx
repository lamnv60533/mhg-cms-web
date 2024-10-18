import { Box, Checkbox, Radio, Typography } from "@mui/material"
import { SurveyItem } from "./Survey.styles"
import { QuestionEnum } from "@csm/constants/AppEnums"

const SurveyOther = ({ type, isOther, onClick, onOther }) => {
  return (
    <SurveyItem>
      {type === QuestionEnum["MULTIPLE_CHOICE"] ? (
        <Checkbox disabled sx={{ width: "30px", color: "#C5C5C5" }} />
      ) : (
        <Radio disabled sx={{ width: "30px", color: "#C5C5C5" }} />
      )}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "5px",
        }}
      >
        <Typography
          onClick={onClick}
          sx={{
            color: "#BDBDBD",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Thêm lựa chọn
        </Typography>
        {!isOther && (
          <>
            <Typography
              sx={{
                fontSize: "16px",
              }}
            >
              or
            </Typography>
            <Typography
              onClick={onOther}
              sx={{
                color: "#367AE9",
                fontSize: "16px",
                cursor: "pointer",
              }}
            >
              Thêm lựa chọn “Khác”
            </Typography>
          </>
        )}
      </Box>
    </SurveyItem>
  )
}

export default SurveyOther
