import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useReducer,
} from "react";
import { useIntl } from "react-intl";
import { contextReducer, InFoViewActions } from "./InfoViewReducer";
import { useLocaleContext } from "./LocaleContextProvider";

export type InfoViewData = {
  error: { title?: string; message: string };
  message: { title?: string; message: string };
  info: { title?: string; message: string };
  warning: { title?: string; message: string };
  loading: boolean;
};

export type InfoViewActions = {
  fetchStart: () => void;
  fetchSuccess: () => void;
  fetchError: (error: { title?: string; message: string }) => void;
  showMessage: (message: { title?: string; message: string }) => void;
  showInfo: (info: { title?: string; message: string }) => void;
  showWarning: (warning: { title?: string; message: string }) => void;
  clearInfoView: () => void;
};

export const ContextState: InfoViewData = {
  loading: false,
  error: { title: "", message: "" },
  message: { title: "", message: "" },
  info: { title: "", message: "" },
  warning: { title: "", message: "" }
};

const InfoViewContext = createContext<InfoViewData>(ContextState);

const InfoViewActionsContext = createContext<InfoViewActions>({
  fetchStart: () => { },
  fetchSuccess: (message?: { title?: string; message: string }) => { },
  fetchError: (error: { title?: string; message: string }) => { },
  showMessage: (message: { title?: string; message: string }) => { },
  showInfo: (info: { title?: string; message: string }) => { },
  showWarning: (warning: { title?: string; message: string }) => { },
  clearInfoView: () => { },
});

export const useInfoViewContext = () => useContext(InfoViewContext);
export const useInfoViewActionsContext = () =>
  useContext(InfoViewActionsContext);

type InfoViewContextProviderProps = {
  children: ReactNode;
};

const InfoViewContextProvider: React.FC<InfoViewContextProviderProps> = (
  props
) => {
  const { messages } = useIntl();
  const [state, dispatch] = useReducer(
    contextReducer,
    ContextState,
    () => ContextState
  );

  const { locale } = useLocaleContext();

  const fetchStart = useCallback(() => {
    dispatch({ type: InFoViewActions.FETCH_STARTS });
  }, []);

  const fetchSuccess = useCallback(
    (props?: { title?: string; message?: string }) => {
      dispatch({
        type: InFoViewActions.FETCH_SUCCESS,
        payload: { title: props?.title, message: props?.message },
      });
    },
    []
  );

  const showMessage = useCallback(
    (message: { title?: string; message: string }) => {
      const title =
        message.title !== undefined
          ? message.title
          : (messages["common.success.notifications"] as string);
      dispatch({
        type: InFoViewActions.SET_MESSAGE,
        payload: { title, message: message.message },
      });
    },
    []
  );

  const showInfo = useCallback(
    (info: { title?: string; message: string }) => {
      const title =
        info.title !== undefined
          ? info.title
          : (messages["common.info.notifications"] as string);
      dispatch({
        type: InFoViewActions.SET_INFO,
        payload: { title, message: info.message },
      });
    },
    []
  );

  const showWarning = useCallback(
    (warning: { title?: string; message: string }) => {
      const title =
        warning.title !== undefined
          ? warning.title
          : (messages["common.warning.notifications"] as string);
      dispatch({
        type: InFoViewActions.SET_WARNING,
        payload: { title, message: warning.message },
      });
    },
    []
  );

  const fetchError = useCallback(
    (error: {
      title?: string;
      message:
      | string
      | {
        [key: string]: string;
      };
    }) => {
      const title =
        error.title !== undefined
          ? error.title
          : (messages["common.error.notifications"] as string);

      let message = "";
      const localeId = locale.locale;
      if (typeof error.message === "object") {
        message = error.message[localeId] || error.message["vi"];
      } else {
        message = error.message;
      }

      dispatch({
        type: InFoViewActions.SET_ERROR,
        payload: { title, message: message },
      });
    },
    []
  );

  const clearInfoView = () => {
    dispatch({ type: InFoViewActions.CLEAR_INFOVIEW });
  };

  return (
    <InfoViewContext.Provider value={state}>
      <InfoViewActionsContext.Provider
        value={{
          fetchStart,
          fetchSuccess,
          fetchError,
          showInfo,
          showMessage,
          showWarning,
          clearInfoView,
        }}
      >
        {props.children}
      </InfoViewActionsContext.Provider>
    </InfoViewContext.Provider>
  );
};

export default InfoViewContextProvider;
