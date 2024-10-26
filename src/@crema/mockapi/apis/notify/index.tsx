import { AxiosRequestConfig } from "axios";
import mock from "../MockConfig";
import {
  notifyData,
  notifyHistoryData,
} from "@crema/mockapi/fakedb/notify/notifyData.ts";

mock.onGet("/api/notify").reply((request: AxiosRequestConfig) => {
  const { search, page } = request.params;

  let notify = [...notifyData];

  if (search) {
    notify = notify.filter(
      (notifyItem) =>
        notifyItem.title.toLowerCase().includes(search.toLowerCase()) ||
        notifyItem.content.toLowerCase().includes(search.toLowerCase()),
    );
  }

  return [
    200,
    {
      notifyCount: notify.length,
      notifies: notify.splice(page * 10, (page + 1) * 10),
    },
  ];
});

mock.onGet("/api/notify/history").reply((request: AxiosRequestConfig) => {
  const { search, page } = request.params;

  let notify = [...notifyHistoryData];

  if (search) {
    notify = notify.filter(
      (notifyItem) =>
        notifyItem.title.toLowerCase().includes(search.toLowerCase()) ||
        notifyItem.content.toLowerCase().includes(search.toLowerCase()),
    );
  }

  return [
    200,
    {
      notifyCount: notify.length,
      notifies: notify.splice(page * 10, (page + 1) * 10),
    },
  ];
});
