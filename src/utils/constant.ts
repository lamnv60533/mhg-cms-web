import { Status } from "@csm/constants/AppEnums";
import { getTodayLastDay } from "./helper";

export const bankList = [
  {
    title: "Ngân hàng TMCP Ngoại Thương Việt Nam (Vietcombank)",
    value: "Vietcombank"
  },
  {
    title: "Ngân hàng TMCP Công Thương Việt Nam (VietinBank)",
    value: "VietinBank"
  },
  {
    title: "Ngân hàng TMCP Đầu Tư và Phát Triển Việt Nam (BIDV)",
    value: "BIDV"
  },
  {
    title: "Ngân hàng TMCP Kỹ Thương Việt Nam (Techcombank)",
    value: "Techcombank"
  },
  { title: "Ngân hàng TMCP Á Châu (ACB)", value: "ACB" },
  {
    title: "Ngân hàng TMCP Sài Gòn Thương Tín (Sacombank)",
    value: "Sacombank"
  },
  { title: "Ngân hàng TMCP Quân Đội (MB Bank)", value: "MB Bank" }
];

export const optionStatus = [
  { label: "Đang hoạt động", value: Status.active },
  { label: "Ngưng hoạt động", value: Status.inactive }
];

export const defaultSurveyType = {
  name: "",
  describe: "",
  status: Status.active,
  note: ""
};

export const defaultRankingClassifyType = {
  name: "",
  desc: "",
  revenueFrom: "",
  revenueTo: "",
  discount: "",
  relagatedRevenue: 0,
  status: Status.active,
  up_ranked_point: "",
  point_multiplier: ""
};

export const defaultRankingCharterType = {
  name: "",
  desc: "",
  month: "",
  status: Status.active
};

export const questionDefault = [
  {
    name: "",
    answers: [""],
    correct_answers: [""],
    point: "0",
    created_at: "",
    updated_at: "",
    modified_at: "",
    modified_by: null,
    required: true,
    type: ""
  }
];

export const defaultSurveyInfo = {
  id: "",
  name: "",
  type: null,
  describe: "",
  note: "",
  status: Status.active,
  typeSurvey: "",
  question_ids: []
};

export const defaultPoints = {
  id: "",
  title: "",
  present: "",
  method: "",
  dateFrom: getTodayLastDay().today,
  dateTo: getTodayLastDay().lastDayOfMonth,
  subIndustry: "",
  money: "",
  point: "",
  status: Status.active,
  min_order_amount: "",
  ranking_id: "",
  product_category: undefined,
  location: undefined
};

export const defaultGifts = {
  productsId: "",
  numberConvert: "",
  unitId: "",
  unitName: "",
  pointConvert: "",
  industry: "",
  subIndustry: "",
  status: Status.active
};

export const maxSizeImage = 500 * 1024; // 500KB

export const defaultImg =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSN-D_rHQbbI41ppqh0ZzXjpTOstHxP4G5rkQ&s";
