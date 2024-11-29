import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { CampaignItem, TrainingItem } from "@csm/constants/AppInterfaces";
import { SurveyInfoTable } from "@csm/types/survey/SurveyType";
import { ButtonProps } from "@mui/material";
import { useSignal } from "@preact/signals-react";
import React, { useMemo, useState } from "react";
import { UseFormGetValues } from "react-hook-form";
import PreviewModal from "./PreviewModal";

const PreviewCampaign = ({
  getData,
  training,
  survey,
  ref,
  defaultData,
  buttonProps
}: {
  training: TrainingItem[];
  survey: SurveyInfoTable[];
  defaultData?: CampaignItem;
  getData?: UseFormGetValues<CampaignItem>;
  ref?: React.RefObject<HTMLButtonElement>;
  buttonProps?: ButtonProps;
}) => {
  const infoViewActionsContext = useInfoViewActionsContext();
  const [open, setOpen] = useState(false);
  const data = useSignal(defaultData ?? getData());
  const handleOpen = () => {
    data.value = getData();
    if (data.value.trainingId || data.value.surveyId) {
      setOpen(true);
      return;
    }
    infoViewActionsContext.fetchError({
      message: "Phải chọn khóa đào tạo hoặc khảo sát trước"
    });
  };
  const handleClose = () => setOpen(false);
  const trainingItem = useMemo(() => {
    return training.find((item) => item.id === data.value.trainingId);
  }, [data.value.trainingId, training]);

  const surveyItem = useMemo(() => {
    return survey.find((item) => item.id === data.value.surveyId);
  }, [data.value.surveyId, survey]);

  return (
    <>
      <ButtonRound {...buttonProps} ref={ref} onClick={handleOpen}>
        Xem trước
      </ButtonRound>
      <PreviewModal
        open={open}
        handleClose={handleClose}
        trainingItem={trainingItem}
        surveyItem={surveyItem}
        campaignItem={data.value}
      />
    </>
  );
};

export default PreviewCampaign;
