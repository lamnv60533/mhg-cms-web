export type NotifyManualDataType = {
  id?: number;
  title: string;
  content: string;
  childCategory: string;
  province: string;
  district: string;
  ward: string;
  timeSend: string;
  status: string;
};
export type NotifyHistoryDataType = {
  id?: number;
  order: number;
  title: string;
  content: string;
  childCategoryApply: string;
  province: string;
  district: string;
  ward: string;
  dateSend: string;
  statusSend: string;
  reasonSendFail: string;
  userReceiveNotify: string;
};
