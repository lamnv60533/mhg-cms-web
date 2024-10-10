import styled from "@emotion/styled"
import { Box, Select, TextField } from "@mui/material"

export const FormContainerStyle = styled(Box)({
  padding: "78px 45px 50px",
  backgroundColor: "#fff",
  boxShadow: "0px 4px 20px 0px #EEEEEE80",
  borderRadius: "20px",
  border: "1px solid #F8F9FA",
  marginBottom: "20px",
})

export const SurveyHead = styled(Box)({
  display: "flex",
  gap: "30px",
})

export const SurveyTitle = styled(TextField)({
  flex: 1,
})

export const SurveySelect = styled(Select)({
  display: "block",
  maxWidth: "338px",
  width: "100%",
})

export const SurveyList = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  paddingBottom: "20px",
  marginTop: "10px",
  borderBottom: ".3px solid #9F9A9A",
})

export const SurveyItem = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "20px",
  paddingBottom: "20px",
  marginTop: "10px",
  borderBottom: "1px solid #9F9A9A",
})
