import AppLoader from "@crema/components/AppLoader";
import { Fonts } from "@crema/constants/AppEnums.ts";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { useCustomerUserAdd } from "@crema/hooks/superAdmin/useCustomerUserAdd";
import ButtonRound from "@csm/components/Button/ButtonRound.tsx";
import { CustomerInfo } from "@csm/containers/admin/customerInfo";
import { Box } from "@mui/material";
import { isEmpty } from "lodash";
import { FormProvider } from "react-hook-form";

const AddCustomerUser = ({ isEdit }: { isEdit: boolean }) => {
  const {
    methods,
    customers,
    subCategories,
    loading,
    rankingList,
    onChanged,
    handleBack,
    onSubmit
  } = useCustomerUserAdd(isEdit);

  return (
    <Box minWidth={1070}>
      <Box display={"flex"} justifyContent={"space-between"} mb={9}>
        <Box
          component="h2"
          sx={{
            color: "var(--text-color5)",
            mb: { xs: 4, sm: 4, xl: 6 },
            fontSize: 20,
            fontWeight: Fonts.BOLD
          }}
        >
          <IntlMessages
            id={`superAdmin.user.add.${isEdit ? "customerUserEdit" : "customerUserCreate"}`}
            onBack={handleBack}
          />
        </Box>
        <Box display={"flex"} gap={2}>
          <ButtonRound onClick={handleBack} customVariant="secondary">
            <IntlMessages id="common.cancel" />
          </ButtonRound>
          <ButtonRound
            onClick={methods.handleSubmit(onSubmit)}
            customVariant="primary"
          >
            <IntlMessages id="common.save" />
          </ButtonRound>
        </Box>
      </Box>
      <Box marginTop="36px" width="100%">
        {(!isEdit ||
          (isEdit && !isEmpty(methods.getValues().userInfo.surname))) && (
          <Box
            borderTop="1px solid var(--border-color)"
            bgcolor="var(--bg-color5)"
          >
            {loading.value ? (
              <Box
                sx={{
                  flexDirection: "row",
                  minHeight: "450px",
                  height: "100%",
                  flex: 1,
                  display: "flex",
                  p: 5,
                  justifyContent: "center",
                  alignItems: "center",
                  borderColor: "transparent",
                  borderRadius: "4px",
                  textAlign: "center"
                }}
              >
                <AppLoader />
              </Box>
            ) : (
              <FormProvider {...methods}>
                <form onSubmit={methods.handleSubmit(onSubmit)}>
                  <CustomerInfo
                    isEdit={isEdit}
                    customers={customers.value}
                    subCategories={subCategories.value}
                    rankingList={rankingList.value}
                    onChanged={onChanged}
                  />
                </form>
              </FormProvider>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default AddCustomerUser;
