import { QuestionEnum, Status } from "@csm/constants/AppEnums";

export type SurveyTable = {
  id?: string;
  name?: string;
  describe?: string;
  status?: Status;
  note?: string;
  created_at?: string;
  descriptions?: string;
  question_ids?: string[] | { id: string }[];
  typeSurvey?: string;
};

export type Question = {
  id: string;
  name: string;
  description?: string;
  options?: string[];
  answers?: string[];
  type?: QuestionEnum;
  video_thumnail_url?: string;
  video_url?: string;
};

export type SurveyInfoTable = {
  category_type?: string;
  descriptions?: string;
  id?: string;
  images_link?: string[];
  kind_surveyId?: string;
  name?: string;
  note?: string;
  question_ids?: Question[];
  status?: string;
  type?: string;
  videos_link?: string[];
  describe?: string;
};
