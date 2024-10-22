import AppConfirmDialog from "@crema/components/AppConfirmDialog";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import IntlMessages from "@crema/helpers/IntlMessages";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { CampaignItem, TrainingItem } from "@csm/constants/AppInterfaces";
import { SurveyInfoTable } from "@csm/types/survey/SurveyType";
import { Box, Divider, Modal, Typography } from "@mui/material";
import { useSignal } from "@preact/signals-react";
import { useMemo, useState } from "react";
import { UseFormGetValues } from "react-hook-form";
import ReactPlayer from "react-player";
import { getThumbnailImg } from "../../../../utils/helper";
import QuestionSelectCell from "./QuestionSelectCell";

const PreviewCampaign = ({
  getData,
  training,
  survey,
}: {
  training: TrainingItem[];
  survey: SurveyInfoTable[];
  getData: UseFormGetValues<CampaignItem>;
}) => {
  const infoViewActionsContext = useInfoViewActionsContext();
  const [open, setOpen] = useState(false);
  const [isDeleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const data = useSignal(getData());
  const handleOpen = () => {
    data.value = getData();
    if (data.value.trainingId || data.value.surveyId) {
      setOpen(true);
      return;
    }
    infoViewActionsContext.fetchError(
      "Phải chọn khóa đào tạo hoặc khảo sát trước"
    );
  };
  const handleClose = () => setOpen(false);
  const trainingItem = useMemo(() => {
    return training.find((item) => item.id === data.value.trainingId);
  }, [data.value.trainingId]);

  const surveyItem = useMemo(() => {
    return survey.find((item) => item.id === data.value.surveyId);
  }, [data.value.surveyId]);
  console.log("surveyItem", surveyItem);
  return (
    <Box>
      <AppConfirmDialog
        open={isDeleteDialogOpen}
        onDeny={setDeleteDialogOpen}
        onConfirm={() => setDeleteDialogOpen(false)}
        title={<IntlMessages id="contactApp.deleteContact" />}
        dialogTitle={<IntlMessages id="common.deleteItem" />}
      />
      <ButtonRound onClick={handleOpen}>Xem trước</ButtonRound>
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
            borderRadius: "10px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid #ccc",
              px: "24px",
              py: "15px",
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
                  width={430}
                  height={241}
                  light={
                    trainingItem.link_thumbnail ??
                    getThumbnailImg(trainingItem.link_URL)
                  }
                  url={trainingItem.link_URL}
                />
                <Box
                  flexDirection="column"
                  display="flex"
                  alignItems={"center"}
                >
                  <Typography
                    fontSize={19}
                    fontWeight={600}
                    sx={{ my: "16px" }}
                  >
                    {trainingItem.name}
                  </Typography>
                  <Box
                    dangerouslySetInnerHTML={{ __html: trainingItem.content }} // Rendering HTML
                  />
                </Box>
              </>
            )}
            {surveyItem && (
              <Box
                px={"20px"}
                flexDirection="column"
                alignSelf="flex-start"
                display="flex"
                width="100%"
              >
                <Typography
                  color="rgba(218, 37, 29, 1)"
                  fontSize={16}
                  fontWeight={700}
                  sx={{ my: "16px", whiteSpace: "pre-line" }}
                >
                  {"Thực hiện khảo sát nhận ngay quà tặng từ Bánh mì Má Hải"}
                </Typography>
                <Divider
                  orientation="horizontal"
                  sx={{
                    marginY: "20px",
                  }}
                  flexItem
                />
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
                height: 60,
              }}
              onClick={handleClose}
              customVariant="secondary"
            >
              <IntlMessages id="common.close" />
            </ButtonRound>
          </Box>
        </Box>
      </Modal>
    </Box>
  );
};

export default PreviewCampaign;
