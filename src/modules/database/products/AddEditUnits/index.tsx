import IntlMessages from "@crema/helpers/IntlMessages";
import useAddEditUnits from "@crema/hooks/products/useAddEditUnit";
import ButtonRound from "@csm/components/Button/ButtonRound";
import { UnitItem } from "@csm/constants/AppInterfaces";
import FormContainer from "@csm/form-components/FormContainer";
import UIInput from "@csm/form-components/UIInput";
import { Box, Card, Slide } from "@mui/material";
import { Controller, SubmitHandler, useForm } from "react-hook-form";
import { useIntl } from "react-intl";
import { useLocation, useNavigate } from "react-router-dom";

const AddEditUnits = ({ isEdit }: { isEdit: boolean }) => {
  const location = useLocation();
  const { messages } = useIntl();
  const { addEditUnits } = useAddEditUnits();
  const { selectedProd }: { selectedProd?: UnitItem } = location.state || {}; // Access passed data
  const navigate = useNavigate();
  const { control, handleSubmit } = useForm({
    defaultValues: {
      name: selectedProd?.name ?? "",
      code: selectedProd?.code ?? "",
      description: selectedProd?.description ?? "",
      id: selectedProd?.id,
      created_by: selectedProd?.created_by ?? "",
    },
  });

  const onSubmit: SubmitHandler<UnitItem> = async (data) => {
    addEditUnits(data).then(() => {
      navigate("/products/unit");
    });
  };

  const handleBack = () => {
    navigate(-1);
  };
  return (
    <Box>
      <Box display={"flex"} justifyContent={"space-between"} mb={9}>
        <Box
          sx={{
            color: "#191B1C",
            mb: { xs: 4, sm: 4, xl: 6 },
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          <IntlMessages
            id={`${isEdit ? "product.editUnit" : "product.addUnit"}`}
            onBack={handleBack}
          />
        </Box>
        <Box display={"flex"} gap={2}>
          <ButtonRound onClick={handleBack} customVariant="secondary">
            {messages["common.cancel"] as string}
          </ButtonRound>
          <ButtonRound onClick={handleSubmit(onSubmit)}>
            {messages["common.save"] as string}
          </ButtonRound>
        </Box>
      </Box>
      <FormContainer onSubmit={handleSubmit(onSubmit)}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Slide direction="left" in mountOnEnter unmountOnExit>
            <Card
              style={{
                padding: 20,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                position: "relative",
              }}
            >
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr",
                  gap: 5,
                }}
              >
                <Controller
                  name="name"
                  rules={{ required: "Tên đơn vị tính không được để trống" }}
                  control={control}
                  render={({ field, fieldState }) => (
                    <UIInput
                      field={field}
                      fieldState={fieldState}
                      label={messages["product.unitName"] as string}
                      placeholder={messages["product.unitName"] as string}
                    />
                  )}
                />
                <Controller
                  name="code"
                  rules={{ required: "Mã không được để trống" }}
                  control={control}
                  render={({ field, fieldState }) => (
                    <UIInput
                      field={field}
                      fieldState={fieldState}
                      label={messages["product.unitCode"] as string}
                      placeholder={messages["product.unitCode"] as string}
                    />
                  )}
                />
                <Controller
                  name="description"
                  control={control}
                  render={({ field, fieldState }) => (
                    <UIInput
                      field={field}
                      fieldState={fieldState}
                      label={messages["common.description"] as string}
                      placeholder={messages["common.description"] as string}
                    />
                  )}
                />
              </Box>
            </Card>
          </Slide>
        </Box>
      </FormContainer>
    </Box>
  );
};

export default AddEditUnits;
