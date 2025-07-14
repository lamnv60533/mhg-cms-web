import { dialogRef } from "@crema/components/AppConfirmDialog";
import {
  InfoViewActions,
  useInfoViewActionsContext
} from "@crema/context/AppContextProvider/InfoViewContextProvider";
import { isRequestSuccessful, sanitizeData } from "@crema/helpers/ApiHelper";
import jwtAxios from "@crema/services/axios";
import { renewToken, setAuthToken } from "@crema/services/axios/ApiConfig";
import {
  APIErrorProps,
  APIErrorResProps
} from "@crema/types/models/APIDataProps";
import { AxiosResponse, CancelToken } from "axios";
import _ from "lodash";
import { useEffect, useRef, useState } from "react";

export const useGetDataApi = <T,>(
  url: string,
  initialData?: T,
  params?: any,
  initialCall?: boolean,
  callbackFun?: (data: T) => void,
  cts?: CancelToken
) => {
  if (initialCall === undefined) {
    initialCall = true;
  }
  const { fetchError, fetchSuccess } = useInfoViewActionsContext();
  const [initialUrl, setInitialUrl] = useState<string>(url);
  const [allowApiCall, setAllowApiCall] = useState<boolean>(initialCall);
  const [loading, setLoading] = useState<boolean>(initialCall);
  const [apiData, setData] = useState<T>(initialData ? initialData : ([] as T));
  const [queryParams, updateQueryParams] = useState<object>(params);
  const resStateRef = useRef<boolean>(false);
  const didCancelRef = useRef<boolean>(false);

  const updateInitialUrl = (value: string) => {
    setAllowApiCall(true);
    setInitialUrl(value);
  };

  const reCallAPI = () => {
    setQueryParams(queryParams);
  };

  const setQueryParams = (queryParams: object) => {
    setLoading(true);
    updateQueryParams({ ...queryParams });
    setAllowApiCall(true);
  };

  useEffect(() => {
    didCancelRef.current = false;
    const fetchData = () => {
      resStateRef.current = true;
      let params = {};
      if (!_.isEmpty(queryParams)) {
        params = {
          ...trimObjectValues(queryParams)
        };
      }
      jwtAxios
        .get(initialUrl, { params: sanitizeData(params), cancelToken: cts })
        .then((data: AxiosResponse) => {
          resStateRef.current = false;
          if (!didCancelRef.current) {
            if (isRequestSuccessful(data.status)) {
              setLoading(false);
              setData(data.data);
              if (callbackFun) callbackFun(data.data);
            } else {
              setLoading(false);
              fetchError(data.data.error ? data.data.error : data.data.message);
              setData(initialData ? initialData : ({} as T));
              if (callbackFun) callbackFun(data.data);
            }
          }
        })
        .catch(async (error: APIErrorProps) => {
          if (error.response?.status === 401) {
            const refreshToken = localStorage.getItem("token");
            const { accessToken, refreshToken: newRefreshToken } =
              await renewToken(refreshToken);
            if (accessToken && newRefreshToken) {
              setAuthToken(accessToken, newRefreshToken);
              return new Promise((_, reject) => {
                error.config.headers.Authorization = `Bearer ${accessToken}`;
                jwtAxios
                  .get(initialUrl, {
                    params: sanitizeData(params),
                    cancelToken: cts
                  })
                  .then((data: AxiosResponse) => {
                    resStateRef.current = false;
                    if (!didCancelRef.current) {
                      if (isRequestSuccessful(data.status)) {
                        setLoading(false);
                        setData(data.data);
                        if (callbackFun) callbackFun(data.data);
                      } else {
                        setLoading(false);
                        fetchError(
                          data.data.error ? data.data.error : data.data.message
                        );
                        setData(initialData ? initialData : ({} as T));
                        if (callbackFun) callbackFun(data.data);
                      }
                    }
                  })
                  .catch(async (error: APIErrorProps) => {
                    setLoading(false);
                    await handle401Error();
                    return reject(error.response?.data);
                  });
              });
            }

            setLoading(false);
            await handle401Error();
            return;
          }
          if (error.response?.data?.message) {
            if (callbackFun) callbackFun(error?.response?.data as T);
            fetchError({
              message: error.response?.data?.message
            });
          } else {
            fetchError({
              message: error.message!
            });
            if (callbackFun) callbackFun(error as T);
          }
          setLoading(false);
        });
    };
    if (allowApiCall && (!resStateRef.current || cts)) fetchData();
    return () => {
      didCancelRef.current = true;
    };
  }, [initialUrl, queryParams, allowApiCall]);
  return [
    {
      loading,
      apiData,
      initialUrl
    },
    {
      setData,
      setLoading,
      updateInitialUrl,
      setQueryParams,
      reCallAPI
    }
  ] as const;
};

export const trimObjectValues = (obj: any) => {
  if (_.isEmpty(obj)) {
    return obj;
  }
  Object.keys(obj).forEach((key) => {
    if (obj[key] && typeof obj[key] === "string") {
      obj[key] = obj[key].trim();
    }
  });
  return obj;
};

const handleApiResponse = <T,>(
  url: string,
  fetchSuccess: (props?: { title?: string; message?: string }) => void,
  data: AxiosResponse<T>,
  resolve: (data: T) => void,
  reject: (data: APIErrorResProps) => void,
  title?: string,
  message?: string
) => {
  fetchSuccess({ title, message });
  if (isRequestSuccessful(data.status)) {
    return resolve(data.data);
  } else {
    return reject(data.data as APIErrorResProps);
  }
};

const handle401Error = async () => {
  setAuthToken();
  await dialogRef?.current?.show({
    title: "Phiên làm việc của bạn đã hết hạn",
    message: "Vui lòng đăng nhập lại",
    negative: {
      hide: true
    },
    positive: {
      text: "Đăng nhập lại",
      onClick: async () => {
        const currentPath = window.location.pathname.replace("edit", "");
        const signinUrl = `/signin?redirect=${encodeURIComponent(currentPath)}`;
        window.location.href = signinUrl;
      }
    }
  });
};
const handleAPIError = async (
  url: string,
  fetchSuccess: () => void,
  fetchError: (error: {
    isSessionExpired?: boolean;
    title?: string;
    message: string;
  }) => void,
  error: APIErrorProps,
  reject: (data: APIErrorResProps) => void,
  resolve?: (data: any) => void
) => {
  if (error.response?.status === 401) {
    const refreshToken = localStorage.getItem("token");
    const { accessToken, refreshToken: newRefreshToken } =
      await renewToken(refreshToken);
    if (accessToken && newRefreshToken) {
      setAuthToken(accessToken, newRefreshToken);
      error.config.headers.Authorization = `Bearer ${accessToken}`;
      return jwtAxios
        .request(error.config)
        .then((data: AxiosResponse) => {
          return handleApiResponse(url, fetchSuccess, data, resolve, reject);
        })
        .catch(async (error: APIErrorProps) => {
          fetchSuccess();
          handle401Error();
          return reject(error.response.data);
        });
    }

    fetchSuccess();
    handle401Error();
    return reject(error.response.data);
  }

  fetchError({ message: error.response?.data?.message });
  if (error.response?.data?.message) {
    return reject(error.response.data);
  } else {
    return reject(error as APIErrorResProps);
  }
};

export const postDataApi = <T,>(
  url: string,
  infoViewContext: InfoViewActions,
  payload: object,
  isHideLoader?: boolean,
  headers = {}
): Promise<T> => {
  const { fetchStart, fetchSuccess, fetchError } = infoViewContext;
  return new Promise((resolve, reject) => {
    if (!isHideLoader) fetchStart();
    jwtAxios
      .post(url, sanitizeData(payload), headers ? { headers } : {})
      .then((data: AxiosResponse) => {
        return handleApiResponse<T>(
          url,
          fetchSuccess,
          data,
          resolve,
          reject,
          "Thành công",
          "Cập nhật dữ liệu thành công"
        );
      })
      .catch((error: APIErrorProps) => {
        return handleAPIError(
          url,
          fetchSuccess,
          fetchError,
          error,
          reject,
          resolve
        );
      });
    return Promise.resolve();
  });
};

export const putDataApi = <T,>(
  url: string,
  infoViewContext: InfoViewActions,
  payload: object,
  isHideLoader = false
): Promise<T> => {
  const { fetchStart, fetchSuccess, fetchError } = infoViewContext;
  return new Promise((resolve, reject) => {
    if (!isHideLoader) fetchStart();
    jwtAxios
      .put(url, sanitizeData(payload))
      .then((data: AxiosResponse) => {
        return handleApiResponse<T>(url, fetchSuccess, data, resolve, reject);
      })
      .catch((error: APIErrorProps) => {
        return handleAPIError(
          url,
          fetchSuccess,
          fetchError,
          error,
          reject,
          resolve
        );
      });
    return Promise.resolve();
  });
};
export const patchDataApi = <T,>(
  url: string,
  infoViewContext: InfoViewActions,
  payload: object,
  isHideLoader = false
): Promise<T> => {
  const { fetchStart, fetchSuccess, fetchError } = infoViewContext;
  return new Promise((resolve, reject) => {
    if (!isHideLoader) fetchStart();
    jwtAxios
      .patch(url, sanitizeData(payload))
      .then((data: AxiosResponse) => {
        return handleApiResponse<T>(url, fetchSuccess, data, resolve, reject);
      })
      .catch((error: APIErrorProps) => {
        return handleAPIError(
          url,
          fetchSuccess,
          fetchError,
          error,
          reject,
          resolve
        );
      });
    return Promise.resolve();
  });
};

export const getDataApi = <T,>(
  url: string,
  infoViewContext: InfoViewActions,
  params = {},
  isHideLoader = false,
  headers = {}
): Promise<T> => {
  const { fetchStart, fetchSuccess, fetchError } = infoViewContext;
  return new Promise((resolve, reject) => {
    if (!isHideLoader) fetchStart();
    jwtAxios
      .get(url, { params: sanitizeData(params), headers })
      .then((data: AxiosResponse) => {
        return handleApiResponse<T>(url, fetchSuccess, data, resolve, reject);
      })
      .catch((error: APIErrorProps) => {
        return handleAPIError(
          url,
          fetchSuccess,
          fetchError,
          error,
          reject,
          resolve
        );
      });
    return Promise.resolve();
  });
};

export const deleteDataApi = <T,>(
  url: string,
  infoViewContext: InfoViewActions,
  params = {},
  isHideLoader = false
): Promise<T> => {
  const { fetchStart, fetchSuccess, fetchError } = infoViewContext;
  return new Promise((resolve, reject) => {
    if (!isHideLoader) fetchStart();
    jwtAxios
      .delete(url, { params })
      .then((data: AxiosResponse) => {
        return handleApiResponse<T>(url, fetchSuccess, data, resolve, reject);
      })
      .catch((error: APIErrorProps) => {
        return handleAPIError(
          url,
          fetchSuccess,
          fetchError,
          error,
          reject,
          resolve
        );
      });
    return Promise.resolve();
  });
};

export const uploadDataApi = <T,>(
  url: string,
  infoViewContext: InfoViewActions,
  payload = {},
  isHideLoader = false,
  onUploadProgress = () => {
    // console.log("");
  },
  headers = {}
): Promise<T> => {
  const { fetchStart, fetchSuccess, fetchError } = infoViewContext;
  return new Promise((resolve, reject) => {
    if (!isHideLoader) fetchStart();
    jwtAxios
      .post(url, payload, {
        onUploadProgress,
        headers: {
          "content-type": "application/x-www-form-urlencoded",
          ...headers
        }
      })
      .then((data: AxiosResponse) => {
        return handleApiResponse<T>(url, fetchSuccess, data, resolve, reject);
      })
      .catch((error: APIErrorProps) => {
        return handleAPIError(
          url,
          fetchSuccess,
          fetchError,
          error,
          reject,
          resolve
        );
      });
    return Promise.resolve();
  });
};

export const uploadFileApi = <T,>(
  url: string,
  infoViewContext: InfoViewActions,
  payload = {},
  isHideLoader = false,
  onUploadProgress = () => {
    // console.log("");
  },
  headers = {}
): Promise<T> => {
  const { fetchStart, fetchSuccess, fetchError } = infoViewContext;
  return new Promise((resolve, reject) => {
    if (!isHideLoader) fetchStart();
    jwtAxios
      .post(url, payload, {
        onUploadProgress,
        headers: {
          "content-type": "multipart/form-data",
          ...headers
        }
      })
      .then((data: AxiosResponse) => {
        return handleApiResponse<T>(url, fetchSuccess, data, resolve, reject);
      })
      .catch((error: APIErrorProps) => {
        return handleAPIError(
          url,
          fetchSuccess,
          fetchError,
          error,
          reject,
          resolve
        );
      });
    return Promise.resolve();
  });
};

export const uploadPutDataApi = <T,>(
  url: string,
  infoViewContext: InfoViewActions,
  payload = {},
  isHideLoader = false
) => {
  const { fetchStart, fetchSuccess, fetchError } = infoViewContext;
  return new Promise((resolve, reject) => {
    if (!isHideLoader) fetchStart();
    jwtAxios
      .put(url, payload, {
        headers: {
          "content-type": "multipart/form-data"
        }
      })
      .then((data: AxiosResponse) => {
        return handleApiResponse<T>(url, fetchSuccess, data, resolve, reject);
      })
      .catch((error: APIErrorProps) => {
        return handleAPIError(
          url,
          fetchSuccess,
          fetchError,
          error,
          reject,
          resolve
        );
      });
    return Promise.resolve();
  });
};

export const uploadFileAsyncApi = <T,>(
  url: string,
  infoViewContext: InfoViewActions,
  payload = {},
  isHideLoader = false,
  headers = {}
): Promise<T> => {
  const { fetchStart, fetchSuccess, fetchError } = infoViewContext;
  return new Promise((resolve, reject) => {
    if (!isHideLoader) fetchStart();
    jwtAxios
      .post(url, payload, {
        headers: {
          "content-type": "multipart/form-data",
          ...headers
        }
      })
      .then((data: AxiosResponse) => {
        return handleApiResponse<T>(url, fetchSuccess, data, resolve, reject);
      })
      .catch((error: APIErrorProps) => {
        return handleAPIError(
          url,
          fetchSuccess,
          fetchError,
          error,
          reject,
          resolve
        );
      });
    return Promise.resolve();
  });
};
