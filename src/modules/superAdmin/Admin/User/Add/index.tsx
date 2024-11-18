import AppLoader from "@crema/components/AppLoader";
import { Fonts } from "@crema/constants/AppEnums.ts";
import IntlMessages from "@crema/helpers/IntlMessages.tsx";
import { useUserAdd } from "@crema/hooks/superAdmin/useUserAdd.ts";
import ButtonRound from "@csm/components/Button/ButtonRound.tsx";
import { UserTab } from "@csm/constants/AppEnums.ts";
import { CustomerCategoryAssignTab } from "@csm/containers/admin/CustomerCategoryAssignTab";
import { MoreInfoTab } from "@csm/containers/admin/moreInfoTab";
import { NotifyTab } from "@csm/containers/admin/notifyTab";
import { RoleAssignTab } from "@csm/containers/admin/roleAssignTab";
import { AdminTab } from "@csm/containers/admin/tab";
import { UserInfo } from "@csm/containers/admin/userInfoTab";
import { Box } from "@mui/material";
import { isEmpty } from "lodash";
import { FormProvider } from "react-hook-form";

const AddUser = ({ isEdit }: { isEdit: boolean }) => {
  const {
    value,
    methods,
    customers,
    subCategories,
    loading,
    onChanged,
    setValue,
    handleBack,
    onSubmit
  } = useUserAdd(isEdit);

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
            id={`superAdmin.user.add.${isEdit ? "userEdit" : "userCreate"}`}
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
        <AdminTab value={value} setValue={setValue} />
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
                  {value === UserTab.User && (
                    <UserInfo isEdit={isEdit} onChanged={onChanged} />
                  )}
                  {value === UserTab.MoreInfo && <MoreInfoTab />}
                  {value === UserTab.RoleAssign && <RoleAssignTab />}
                  {value === UserTab.CustomerCategoryAssign &&
                  customers.value &&
                  subCategories.value ? (
                    <CustomerCategoryAssignTab
                      customers={customers.value}
                      subCategories={subCategories.value}
                    />
                  ) : null}
                  {value === UserTab.Notify && <NotifyTab />}
                </form>
              </FormProvider>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default AddUser;
