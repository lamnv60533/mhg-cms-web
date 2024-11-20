import { Fonts, TrainingType } from "@crema/constants/AppEnums";
import { Box, Card, Slide } from "@mui/material";
import { useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { joditConfig } from "@crema/constants/defaultConfig";
import IntlMessages from "@crema/helpers/IntlMessages";
import useTrainingAddEdit from "@crema/hooks/training/useTrainingAddEdit";
import { subCategories } from "@crema/hooks/useInit";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { mapStatus, Status, TagTraining } from "@csm/constants/AppEnums";
import { TrainingItem } from "@csm/constants/AppInterfaces";
import FormContainer from "@csm/form-components/FormContainer";
import { Label } from "@csm/form-components/UI.styles";
import UIInput from "@csm/form-components/UIInput";
import UISelect from "@csm/form-components/UISelect";
import JoditEditor from "jodit-react";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { getThumbnailImg } from "../../../../utils/helper";

export const AddEditTraining = ({ isAddNew }: { isAddNew: boolean }) => {
  const location = useLocation();
  const { messages } = useIntl();
  const { selectedProd }: { selectedProd?: TrainingItem } =
    location.state || {}; // Access passed data
  const editor = useRef(null);
  const navigate = useNavigate();
  const { addEditTraining } = useTrainingAddEdit();
  const { control, handleSubmit } = useForm({
    defaultValues: {
      name: selectedProd?.name,
      status: selectedProd?.status ?? Status.active,
      form_train: TrainingType.ONLINE,
      link_thumbnail: selectedProd?.link_thumbnail,
      link_URL: selectedProd?.link_URL,
      sub_categories: selectedProd?.sub_categories.map((item) => item.id) ?? [],
      target: selectedProd?.target,
      object_train: selectedProd?.object_train,
      content: selectedProd?.content,
      id: selectedProd?.id,
      tag: selectedProd?.tag ?? []
    }
  });

  const onSubmit: SubmitHandler<any> = async (data) => {
    addEditTraining({
      ...data,
      link_thumbnail: data.link_thumbnail || getThumbnailImg(data.link_URL),
      sub_categories: data.sub_categories.map((item) => ({
        id: item
      }))
    }).then(() => {
      navigate("/training");
    });
  };

  return (
    <Box height="100%" display="flex" flexDirection="column">
      <Box
        display="flex"
        justifyContent="space-between"
        component="h2"
        sx={{
          mb: 5,
          fontSize: 20,
          fontWeight: Fonts.BOLD
        }}
      >
        <IntlMessages
          id={isAddNew ? "training.add" : "training.edit"}
          onBack={() => navigate(-1)}
        />
        <Box display="flex" gap={5}>
          <Box display={"flex"} gap={2}>
            <ButtonRound onClick={() => navigate(-1)} customVariant="secondary">
              <IntlMessages id="common.cancel" />
            </ButtonRound>
            <ButtonRound
              onClick={handleSubmit(onSubmit)}
              customVariant="primary"
            >
              <IntlMessages id="common.save" />
            </ButtonRound>
          </Box>
        </Box>
      </Box>
      <FormContainer onSubmit={handleSubmit(onSubmit)}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column"
          }}
        >
          <Slide direction="left" in mountOnEnter unmountOnExit>
            <Card
              style={{
                padding: 20,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                position: "relative"
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 5
                }}
              >
                <Controller
                  name="name"
                  rules={{ required: "Tiêu đề không được để trống" }}
                  control={control}
                  render={({ field, fieldState }) => (
                    <UIInput
                      field={field}
                      fieldState={fieldState}
                      label={messages["common.title"] as string}
                      placeholder={messages["common.title"] as string}
                    />
                  )}
                />
                <Controller
                  name="target"
                  rules={{ required: "Mục tiêu đào tạo không được để trống" }}
                  control={control}
                  render={({ field, fieldState }) => (
                    <UIInput
                      field={field}
                      fieldState={fieldState}
                      label={messages["training.trainingTarget"] as string}
                      placeholder={
                        messages["training.trainingTarget"] as string
                      }
                    />
                  )}
                />
                <Controller
                  name="form_train"
                  rules={{ required: "Loại đào tạo không được để trống" }}
                  control={control}
                  render={({ field, fieldState }) => (
                    <UISelect
                      fieldState={fieldState}
                      name="trainingType"
                      options={[
                        {
                          value: TrainingType.ONLINE,
                          label: messages["training.online"] as string
                        }
                      ]}
                      label={messages["training.trainingType"] as string}
                      {...field}
                    />
                  )}
                />
                <Controller
                  name="object_train"
                  control={control}
                  render={({ field, fieldState }) => (
                    <UIInput
                      field={field}
                      fieldState={fieldState}
                      label={messages["training.trainingObject"] as string}
                      placeholder={
                        messages["training.trainingObject"] as string
                      }
                    />
                  )}
                />
                <Controller
                  name="sub_categories"
                  rules={{ required: "Ngành hàng con không được để trống" }}
                  control={control}
                  render={({ field, fieldState }) => (
                    <UISelect
                      fieldState={fieldState}
                      name="sub_categories"
                      options={subCategories.value.map((item) => ({
                        value: item.id,
                        label: item.name
                      }))}
                      label={messages["common.subCategory"] as string}
                      multiple
                      {...field}
                    />
                  )}
                />
                <Controller
                  name="status"
                  rules={{ required: "Trạng thái không được để trống" }}
                  control={control}
                  render={({ field, fieldState }) => (
                    <UISelect
                      fieldState={fieldState}
                      name="status"
                      options={[
                        {
                          value: Status.active,
                          label: messages["common.active"].toString()
                        },
                        {
                          value: Status.inactive,
                          label: messages["common.inactive"].toString()
                        }
                      ]}
                      label={messages["common.status"].toString()}
                      renderValue={(value) => mapStatus[value as Status].text}
                      {...field}
                    />
                  )}
                />
                <Controller
                  name="link_thumbnail"
                  rules={{
                    validate: (value) => {
                      if (!value) return true;
                      //must be a valid image URL
                      if (!value.match(/\.(jpeg|jpg|gif|png)$/)) {
                        return "Link ảnh không hợp lệ";
                      }

                      return true;
                    }
                  }}
                  control={control}
                  render={({ field, fieldState }) => (
                    <UIInput
                      field={field}
                      fieldState={fieldState}
                      label={messages["training.thumbnail"] as string}
                      placeholder={messages["training.thumbnail"] as string}
                    />
                  )}
                />
                <Controller
                  rules={{
                    required: "Link video không được để trống",
                    validate: (value) => {
                      if (
                        !value.match(
                          /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.?be)\/.+$/
                        )
                      ) {
                        return "Link video không hợp lệ";
                      }
                      return true;
                    }
                  }}
                  name="link_URL"
                  control={control}
                  render={({ field, fieldState }) => (
                    <UIInput
                      field={field}
                      fieldState={fieldState}
                      label={messages["training.youtubeURL"] as string}
                      placeholder={messages["training.youtubeURL"] as string}
                    />
                  )}
                />
                <Controller
                  name="tag"
                  control={control}
                  render={({ field, fieldState }) => (
                    <UISelect
                      fieldState={fieldState}
                      name="tag"
                      options={TagTraining}
                      multiple
                      label={messages["training.tag"].toString()}
                      {...field}
                    />
                  )}
                />
              </Box>
              <Label sx={{ mt: 3 }}>
                <IntlMessages id="training.trainingContent" />
              </Label>
              <Controller
                name="content"
                control={control}
                render={({ field }) => (
                  <Box
                    id="joditEditor"
                    sx={{
                      width: "100%"
                    }}
                  >
                    <JoditEditor ref={editor} config={joditConfig} {...field} />
                  </Box>
                )}
              />
            </Card>
          </Slide>
        </Box>
      </FormContainer>
    </Box>
  );
};

export default AddEditTraining;
