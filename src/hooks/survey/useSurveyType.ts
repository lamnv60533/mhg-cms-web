import useCommonGetList from "@crema/hooks/useCommonGetList";
import { SurveyTable } from "@csm/types/survey/SurveyType";

export const useSurveyType = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const { data: orderData, ...props } = useCommonGetList<SurveyTable>({
    url: "/kind-survey",
    permittedRole
  });

  return {
    data: orderData,
    ...props
  };
};
