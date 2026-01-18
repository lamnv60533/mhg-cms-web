import useCommonGetList from "@crema/hooks/useCommonGetList";

export const useSurveyInfo = ({
  permittedRole
}: {
  permittedRole?: string[] | string;
} = {}) => {
  const { data: surveyData, ...props } = useCommonGetList<any>({
    url: "/surveys",
    additionalParams: {
      status: ["ACTIVE", "INACTIVE"]
    },
    mapData: (item) => {
      return {
        id: item.id || "",
        name: item.name,
        status: item.status || "",
        describe: item.descriptions || "",
        note: item.note || "",
        created_at: item.created_at || "",
        question_ids: item.question_ids || [],
        typeSurvey: item.kind_surveyId || {},
        kind_survey: item.kind_survey || {},
        kind: item.kind_survey.name,
        link_thumbnail: item.link_thumbnail || ""
      };
    },
    permittedRole
  });

  return {
    data: surveyData,
    ...props
  };
};
