import { useState } from "react";
import { useMediaQuery, useTheme } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { postDataApi } from "@crema/hooks/APIHooks.tsx";
import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider.tsx";
import { ROLE } from "@csm/constants/AppConstant.ts";
import { RoleType, RoleDataTypeInterface } from "@csm/types/UserApp.ts";

export const useRoleAdd = (isEdit: boolean) => {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.up("sm"));
  const navigate = useNavigate();
  const [_, setSearchQuery] = useState("");
  const infoViewActionsContext = useInfoViewActionsContext();
  const location = useLocation();
  const { item }: { item: RoleDataTypeInterface } = location.state ?? {};

  const methods = useForm({
    defaultValues: {
      dashboard: isEdit
        ? [
            {
              name: item.roleName,
              description: item.roleDescription,
              view: false,
              edit: false,
              export: false,
            },
          ]
        : [
            {
              name: "Dashboard",
              description: "Manage Dashboard",
              view: false,
              edit: false,
              export: false,
            },
            {
              name: "User",
              description: "Manage User",
              view: false,
              edit: false,
              export: false,
            },
            {
              name: "Role",
              description: "Manage Role",
              view: false,
              edit: false,
              export: false,
            },
            {
              name: "Campaign",
              description: "Manage Campaign",
              view: false,
              edit: false,
              export: false,
            },
            {
              name: "Products",
              description: "Manage Products",
              view: false,
              edit: false,
              export: false,
            },
            {
              name: "Training",
              description: "Manage Training",
              view: false,
              edit: false,
              export: false,
            },
            {
              name: "Survey",
              description: "Manage Survey",
              view: false,
              edit: false,
              export: false,
            },
            {
              name: "Points",
              description: "Manage Points",
              view: false,
              edit: false,
              export: false,
            },
            {
              name: "Setting",
              description: "Manage Setting",
              view: false,
              edit: false,
              export: false,
            },
          ],
    },
  });

  const onSearchCustomer = (e: any) => {
    setSearchQuery(e.target.value);
  };

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = ({ dashboard }: { dashboard: RoleType[] }) => {
    const promises = [];
    dashboard.forEach(async (item) => {
      const _item = {
        name: item.name,
        description: item.description,
        roleGroup: [
          {
            id: 1,
          },
        ],
        created_at: new Date().toJSON(),
      };
      promises.push(postDataApi("role", infoViewActionsContext, _item));
    });

    Promise.allSettled(promises).then(() => {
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
