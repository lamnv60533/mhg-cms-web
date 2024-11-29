import AddIcon from "@mui/icons-material/Add";
import AddLinkIcon from "@mui/icons-material/AddLink";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import LinkOffIcon from "@mui/icons-material/LinkOff";
import { Box, FormControlLabel, FormGroup, Switch, Tooltip } from "@mui/material";
import { useIntl } from "react-intl";
interface SurveyFooterProps {
  isRequired: boolean;
  showUrl?: boolean;
  onDelete: () => void;
  onCopy: () => void;
  onAddQuestion: () => void;
  onRequired: (value: boolean) => void;
  onShowUrl: () => void;
}

const SurveyFooter = ({
  isRequired,
  onDelete,
  onCopy,
  onAddQuestion,
  onRequired,
  onShowUrl,
  showUrl
}: SurveyFooterProps) => {
  const { messages } = useIntl();
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        gap: "10px",
        mt: "20px"
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          paddingRight: "20px",
          borderRight: "1px solid #e0e0e0"
        }}
      >
        {showUrl ? (
          <Tooltip title="Ẩn đường liên kết">
            <LinkOffIcon
              onClick={onShowUrl}
              sx={{ fontSize: "24px", color: "#9F9A9A", cursor: "pointer" }}
            />
          </Tooltip>
        ) : (
          <Tooltip title="Hiện đường liên kết">
            <AddLinkIcon
              onClick={onShowUrl}
              sx={{ fontSize: "24px", color: "#9F9A9A", cursor: "pointer" }}
            />
          </Tooltip>
        )}
        <Tooltip title="Tạo câu hỏi">
          <AddIcon
            onClick={onAddQuestion}
            sx={{ fontSize: "24px", color: "#9F9A9A", cursor: "pointer" }}
          />
        </Tooltip>
        <Tooltip title="Câu hỏi trùng lăp">
          <ContentCopyIcon
            onClick={onCopy}
            sx={{ fontSize: "24px", color: "#9F9A9A", cursor: "pointer" }}
          />
        </Tooltip>
        <Tooltip title="Xóa câu hỏi">
          <DeleteOutlineIcon
            onClick={onDelete}
            sx={{ fontSize: "24px", color: "#9F9A9A", cursor: "pointer" }}
          />
        </Tooltip>
      </Box>
      <FormGroup>
        <FormControlLabel
          onChange={(e) => {
            onRequired((e.target as HTMLInputElement).checked);
          }}
          name="isRequired"
          control={<Switch checked={isRequired} />}
          labelPlacement="start"
          label={messages["common.required"] as string}
          sx={{
            color: "#9F9A9A",
            "& .MuiFormControlLabel-label": {
              color: "#9F9A9A"
            }
          }}
        />
      </FormGroup>
    </Box>
  );
};

export default SurveyFooter;
