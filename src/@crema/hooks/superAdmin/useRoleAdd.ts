import { useState } from "react";
import { useMediaQuery, useTheme } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useIntl } from "react-intl";
import { useForm } from "react-hook-form";
import { RoleType } from "@csm/types/admin/UserApp.ts";
import { postDataApi } from "@crema/hooks/APIHooks.tsx";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { ROLE } from "@csm/constants/AppConstant.ts";

export const useRoleAdd = () => {
  const theme = useTheme();
  const { messages } = useIntl();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));
  const navigate = useNavigate();
  const [search, setSearchQuery] = useState("");
  const infoViewActionsContext = useInfoViewActionsContext();

  const methods = useForm({
    defaultValues: {
      dashboard: [
        {
          name: messages["sidebar.app.dashboard"] as string,
          view: false,
          edit: false,
          export: false,
        },
        {
          name: messages["sidebar.admin.user"] as string,
          view: false,
          edit: false,
          export: false,
        },
        {
          name: messages["sidebar.admin.role"] as string,
          view: false,
          edit: false,
          export: false,
        },
        {
          name: messages["sidebar.data.campaign"] as string,
          view: false,
          edit: false,
          export: false,
        },
        {
          name: messages["sidebar.ecommerce.products"] as string,
          view: false,
          edit: false,
          export: false,
        },
        {
          name: messages["sidebar.data.training"] as string,
          view: false,
          edit: false,
          export: false,
        },
      ],
    },
  });

  const onSearchCustomer = (e: any) => {
    setSearchQuery(e.target.value);
    console.log("onSearchCustomer: ", e.target.value);
  };

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = ({ dashboard }: { dashboard: RoleType[] }) => {
    const promises = [];
    dashboard.forEach(async (item) => {
      promises.push(postDataApi("role", infoViewActionsContext, item));
    });

    Promise.allSettled(promises).then((res) => {
      infoViewActionsContext.showMessage("Tạo Role thành công!");
      navigate(ROLE);
    });
  };

  return {
    methods,
    matches,
    onSearchCustomer,
    handleBack,
    onSubmit,
  };
};
