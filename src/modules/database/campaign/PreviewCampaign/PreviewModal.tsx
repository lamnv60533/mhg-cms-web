import IntlMessages from "@crema/helpers/IntlMessages";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { CampaignItem, TrainingItem } from "@csm/constants/AppInterfaces";
import { SurveyInfoTable } from "@csm/types/survey/SurveyType";
import { Box, Divider, Modal, Typography } from "@mui/material";
import ReactPlayer from "react-player";
import { getThumbnailImg } from "../../../../utils/helper";
import QuestionSelectCell from "./QuestionSelectCell";

const PreviewModal = ({
  open,
  handleClose,
  trainingItem,
  surveyItem,
  campaignItem
}: {
  open: boolean;
  handleClose: () => void;
  trainingItem?: TrainingItem;
  surveyItem?: SurveyInfoTable;
  campaignItem?: CampaignItem;
}) => {
  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 493,
          maxHeight: "80vh",
          overflowY: "auto",
          bgcolor: "background.paper",
          boxShadow: 24,
          borderRadius: "10px"
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #ccc",
            px: "24px",
            py: "15px"
          }}
        >
          <Typography id="modal-title" variant="h4">
            Xem trước
          </Typography>
        </Box>
        <Box
          flexDirection="column"
          display="flex"
          alignItems={"center"}
          justifyContent="center"
          p={"24px"}
        >
          {trainingItem && (
            <>
              <ReactPlayer
                controls={false}
                width={445}
                height={241}
                light={
                  trainingItem.link_thumbnail ??
                  getThumbnailImg(trainingItem.link_URL)
                }
                url={trainingItem.link_URL}
              />
              <Box flexDirection="column" display="flex" width="100%" mb="16px">
                <Typography
                  fontSize={19}
                  fontWeight={600}
                  alignSelf="center"
                  sx={{ my: "16px" }}
                >
                  {trainingItem.name}
                </Typography>
                <Box
                  id="joditEditor"
                  dangerouslySetInnerHTML={{ __html: trainingItem.content }} // Rendering HTML
                />
              </Box>
            </>
          )}
          {surveyItem && (
            <Box
              flexDirection="column"
              alignSelf="flex-start"
              display="flex"
              width="100%"
            >
              {campaignItem.content && (
                <Box
                  id="joditEditor"
                  dangerouslySetInnerHTML={{ __html: campaignItem.content }} // Rendering HTML
                />
              )}
              {((trainingItem && !campaignItem.content) ||
                campaignItem.content) && (
                <Divider
                  orientation="horizontal"
                  sx={{
                    marginY: "20px"
                  }}
                  flexItem
                />
              )}

              {surveyItem.question_ids.map((question, index) => (
                <QuestionSelectCell
                  key={index}
                  question={question}
                  type={question.type}
                />
              ))}
            </Box>
          )}
          <ButtonRound
            style={{
              marginTop: "20px",
              width: 207,
              height: 60
            }}
            onClick={handleClose}
            customVariant="secondary"
          >
            <IntlMessages id="common.close" />
          </ButtonRound>
        </Box>
      </Box>
    </Modal>
  );
};

export default PreviewModal;
