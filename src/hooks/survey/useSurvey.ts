import { useInfoViewActionsContext } from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { postDataApi } from "@crema/hooks/APIHooks";
import { QuestionEnum } from "@csm/constants/AppEnums";
import { SelectChangeEvent } from "@mui/material";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";
import { defaultSurveyInfo } from "../../utils/constant";

interface Survey {
  id?: string;
  question: string;
  type: string;
  isRequired: boolean;
  isOther?: boolean;
  answers: string[];
  isNew?: boolean;
  videoUrl?: string;
  thumbnailUrl?: string;
}

const answerTemplate = "";

const surveyTemplate: Omit<Survey, "id"> = {
  question: "Câu hỏi 1",
  type: QuestionEnum["MULTIPLE_CHOICE"],
  isRequired: true,
  isOther: false,
  answers: [answerTemplate],
  isNew: true,
  videoUrl: "",
  thumbnailUrl: ""
};

const useSurvey = ({ valueSurveys = defaultSurveyInfo, isEdit = false }) => {
  const infoViewActionsContext = useInfoViewActionsContext();
  const navigate = useNavigate();
  const methods = useForm({
    defaultValues: {
      name: valueSurveys.name,
      describe: valueSurveys.describe,
      note: valueSurveys.note,
      status: valueSurveys.status,
      typeSurvey: valueSurveys.typeSurvey
    }
  });

  const questionDefault = valueSurveys.question_ids.map((question) => ({
    id: question.id,
    question: question.name,
    type: question.type,
    answers: question.answers.includes("khác")
      ? question.answers.slice(0, -1)
      : question.answers,
    isRequired: question.required,
    isOther: question.answers.includes("khác"),
    videoUrl: question?.video_url,
    thumbnailUrl: question?.video_thumnail_url
  }));

  const [surveyData, setSurveyData] = useState<Survey[]>(
    isEdit ? questionDefault : [{ ...surveyTemplate }]
  );

  const handleBack = () => {
    navigate("/survey-info", { replace: true });
  };

  const updateSurvey = (id: string, updateFn: (survey: Survey) => Survey) => {
    setSurveyData((prev) =>
      prev.map((survey) => (survey.id === id ? updateFn(survey) : survey))
    );
  };

  const handleChangeType = (event: SelectChangeEvent<string>, id: string) => {
    const { value } = event.target;
    const noChoice =
      value === QuestionEnum["SHORT_ANSWER"] ||
      value === QuestionEnum["GET_PICTURE"];
    updateSurvey(id, (survey) => ({
      ...survey,
      type: value as string,
      isOther: noChoice ? false : survey.isOther,
      answers: noChoice
        ? [QuestionEnum["GET_PICTURE"] ? "1" : ""]
        : [...survey.answers]
    }));
  };

  const handleAddQuestion = (index: number) => {
    setSurveyData((prev) => {
      const newSurvey = { ...surveyTemplate, id: uuidv4() };
      const updatedSurveyData = [...prev];
      updatedSurveyData.splice(index + 1, 0, newSurvey);
      return updatedSurveyData;
    });
  };

  const handleChangeQuestion = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: string
  ) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      question: event.target.value
    }));
  };

  const handleDeleteQuestion = (id: string) => {
    setSurveyData((prev) => prev.filter((survey) => survey.id !== id));
  };

  const handleCopyQuestion = (id: string, index: number) => {
    const survey = surveyData.find((survey) => survey.id === id);
    if (survey) {
      setSurveyData((prev) => {
        const newSurvey = { ...survey, id: uuidv4() };
        const updatedSurveyData = [...prev];
        updatedSurveyData.splice(index + 1, 0, newSurvey);
        return updatedSurveyData;
      });
    }
  };

  const handleRequired = ({ id, value }: { id: string; value: boolean }) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      isRequired: value
    }));
  };

  const handleAddAnswer = (id: string) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      answers: [...survey.answers, answerTemplate]
    }));
  };

  const handleUpdateOtherAnswer = (id: string, value = true) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      isOther: value
    }));
  };

  const handleChangeAnswer = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: string,
    answerId: number
  ) => {
    const { value } = event.target;
    updateSurvey(id, (survey) => ({
      ...survey,
      answers: survey.answers.map((answer, index) =>
        index === answerId ? value : answer
      )
    }));
  };

  const handleDeleteAnswer = (id: string, answerId: number) => {
    updateSurvey(id, (survey) => ({
      ...survey,
      answers: survey.answers.filter((_, index) => index !== answerId)
    }));
  };

  const handleChangeUrl = (
    event: React.ChangeEvent<HTMLInputElement>,
    id: string,
    type: string
  ) => {
    const { value } = event.target;
    switch (type) {
      case "videoUrl":
        updateSurvey(id, (survey) => ({
          ...survey,
          videoUrl: value
        }));
        break;
      case "thumbnailUrl":
        updateSurvey(id, (survey) => ({
          ...survey,
          thumbnailUrl: value
        }));
        break;
      default:
        break;
    }
  };

  const handleSubmit = async (data) => {
    const formatSurvey = (survey) => {
      const answers = survey.answers.map((answer) => answer.toString());
      if (survey.isOther) {
        answers.push("khác");
      }
      return {
        id: isEdit && !survey.isNew ? survey.id : undefined,
        name: survey.question,
        type: survey.type,
        answers: answers,
        required: survey.isRequired,
        correct_answers: [""],
        point: 0,
        video_url: survey?.videoUrl || "",
        video_thumnail_url: survey?.thumbnailUrl || ""
      };
    };

    const totalData = {
      id: isEdit ? valueSurveys.id : undefined,
      name: data.name,
      descriptions: data.describe,
      note: data.note,
      status: data.status,
      kind_survey: { id: data.typeSurvey },
      questionIds: surveyData.map(formatSurvey)
    };

    await postDataApi("surveys", infoViewActionsContext, totalData);
    navigate("/survey-info");
  };

  return {
    methods,
    handleBack,
    surveyData,
    setSurveyData,
    handleChangeType,
    handleAddQuestion,
    handleAddAnswer,
    handleUpdateOtherAnswer,
    handleChangeAnswer,
    handleChangeQuestion,
    handleSubmit,
    handleDeleteAnswer,
    handleRequired,
    handleDeleteQuestion,
    handleCopyQuestion,
    handleChangeUrl
  };
};

export default useSurvey;
