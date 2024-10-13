import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { RoleAssign } from "@csm/constants/AppInterfaces.ts";

const dataList: RoleAssign[] = [
  {
    role: "director",
    description: "superAdmin.user.addRole.directorDescription",
    isAssigned: false,
  },
  {
    role: "manager",
    description: "superAdmin.user.addRole.managerDescription",
    isAssigned: false,
  },
  {
    role: "assistantManager",
    description: "superAdmin.user.addRole.assistantManagerDescription",
    isAssigned: false,
  },
  {
    role: "teamLeader",
    description: "superAdmin.user.addRole.teamLeaderDescription",
    isAssigned: false,
  },
  {
    role: "supervisor",
    description: "superAdmin.user.addRole.supervisorDescription",
    isAssigned: false,
  },
  {
    role: "salesRepresentive",
    description: "superAdmin.user.addRole.salesRepresentiveDescription",
    isAssigned: false,
  },
  {
    role: "other",
    description: "superAdmin.user.addRole.otherDescription",
    isAssigned: false,
  },
];

export const useUserAdd = () => {
  const [value, setValue] = useState(0);
  const navigate = useNavigate();
  const methods = useForm({
    defaultValues: {
      roles: dataList,
      customers: [],
      categories: [],
      useInfo: {
        lastName: "",
        firstName: "",
        userName: "",
        phone: "",
        password: "",
        passwordConfirm: "",
        status: "",
        forceChangePassword: true,
      },
      moreInfo: {
        email: "",
        gender: "",
        birthday: null,
        website: "",
        note: "",
      },
      notify: {
        receiveOrderNotify: false,
        receiveCampaignNotify: false,
        receivePointNotify: false,
        receiveRankingNotify: false,
      },
    },
  });

  const handleBack = () => {
    navigate(-1);
  };

  const onSubmit = (data) => {
    console.log(data);
  };

  return {
    value,
    methods,
    setValue,
    handleBack,
    onSubmit,
  };
};
