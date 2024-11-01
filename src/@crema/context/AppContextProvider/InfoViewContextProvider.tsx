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
  loading: boolean;
};

export type InfoViewActions = {
  fetchStart: () => void;
  fetchSuccess: () => void;
  fetchError: (error: { title?: string; message: string }) => void;
  showMessage: (message: { title?: string; message: string }) => void;
  clearInfoView: () => void;
};

export const ContextState: InfoViewData = {
  loading: false,
  error: { title: "", message: "" },
  message: { title: "", message: "" },
};

const InfoViewContext = createContext<InfoViewData>(ContextState);

const InfoViewActionsContext = createContext<InfoViewActions>({
  fetchStart: () => {},
  fetchSuccess: (message?: { title?: string; message: string }) => {},
  fetchError: (error: { title?: string; message: string }) => {},
  showMessage: (message: { title?: string; message: string }) => {},
  clearInfoView: () => {},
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
          : (messages["common.notifications"] as string);
      dispatch({
        type: InFoViewActions.SET_MESSAGE,
        payload: { title, message: message.message },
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
          : (messages["common.fail.notifications"] as string);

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
          showMessage,
          clearInfoView,
        }}
      >
        {props.children}
      </InfoViewActionsContext.Provider>
    </InfoViewContext.Provider>
  );
};

export default InfoViewContextProvider;
