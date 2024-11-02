import { Status } from "@csm/constants/AppEnums";

export const bankList = [
  {
    title: "Ngân hàng TMCP Ngoại Thương Việt Nam (Vietcombank)",
    value: "Vietcombank",
  },
  {
    title: "Ngân hàng TMCP Công Thương Việt Nam (VietinBank)",
    value: "VietinBank",
  },
  {
    title: "Ngân hàng TMCP Đầu Tư và Phát Triển Việt Nam (BIDV)",
    value: "BIDV",
  },
  {
    title: "Ngân hàng TMCP Kỹ Thương Việt Nam (Techcombank)",
    value: "Techcombank",
  },
  { title: "Ngân hàng TMCP Á Châu (ACB)", value: "ACB" },
  {
    title: "Ngân hàng TMCP Sài Gòn Thương Tín (Sacombank)",
    value: "Sacombank",
  },
  { title: "Ngân hàng TMCP Quân Đội (MB Bank)", value: "MB Bank" },
];

export const optionStatus = [
  { label: "Đang hoạt động", value: Status.active },
  { label: "Ngưng hoạt động", value: Status.inactive },
];

export const defaultSurveyType = {
  name: "",
  describe: "",
  status: Status.active,
  note: "",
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
    is_required: true,
    type: "",
  },
];

export const defaultSurveyInfo = {
  id: "",
  name: "",
  type: null,
  describe: "",
  note: "",
  status: Status.active,
  typeSurvey: "",
  question_ids: [],
};


const today = new Date();
const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1); 

export const defaultPoints = {
  id: "",
  title: "",
  present: "",
  method: "Chiết khấu trên tổng đơn hàng",
  dateFrom: today.toISOString().split('T')[0], // Định dạng thành YYYY-MM-DD
  dateTo: lastDayOfMonth.toISOString().split('T')[0],
  subIndustry: "",
  money: "",
  point: "",
  status: Status.active,
};

export const defaultGifts = {
  productsId: "",
  numberConvert: "",
  unitId: "",
  pointConvert: "",
  industry: "",
  subIndustry: "",
  status: Status.active
};