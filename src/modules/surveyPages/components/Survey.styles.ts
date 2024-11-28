import styled from "@emotion/styled";
import { Box, Button, Select, TextField } from "@mui/material";

export const FormContainerStyle = styled(Box)({
  position: "relative",
  padding: "70px 45px 20px",
  backgroundColor: "#fff",
  boxShadow: "0px 4px 20px 0px #EEEEEE80",
  borderRadius: "20px",
  border: "1px solid #F8F9FA",
  marginBottom: "20px"
});

export const SurveyHead = styled(Box)({
  display: "flex",
  gap: "30px"
});

export const SurveyTitle = styled(TextField)({
  flex: 2,
  maxHeight: "80px",

  input: {
    padding: "18px 26px 16px",
    backgroundColor: "#F8F9FA",
    fontSize: "16px"
  }
});

export const SurveySelect = styled(Select)({
  flex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  maxWidth: "338px",
  width: "100%",
  fontSize: "16px"
});

export const SurveyList = styled(Box)({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  paddingBottom: "20px",
  marginTop: "10px",
  borderBottom: ".3px solid #9F9A9A"
});

export const SurveyItem = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  paddingBottom: "20px",
  width: "100%"
});

export const InputAnswer = styled(TextField)({
  maxHeight: "80px",
  flex: 1,
  input: {
    padding: "18px 26px 16px",
    backgroundColor: "#fff",
    fontSize: "16px",
    borderBottom: "1px solid #9F9A9A",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  }
});

export const InputLink = styled(TextField)({
  maxHeight: "80px",
  flex: 1,
  input: {
    padding: "25px 12px 8px",
    backgroundColor: "#fff",
    fontSize: "16px",
    borderBottom: "1px solid #9F9A9A",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  }
});

export const ButtonImage = styled(Button)({
  width: "100%",
  backgroundColor: "#fff",
  fontSize: "16px",
  borderBottom: "1px solid #9F9A9A",
  borderRadius: "0",
});

export const DeleteAnswer = styled(Button)({
  minWidth: "30px",
  display: "flex",
  padding: 0
});

export const ItemDrag = styled(Box)({
  display: "flex",
  justifyContent: "center",
  marginTop: "10px"
});
