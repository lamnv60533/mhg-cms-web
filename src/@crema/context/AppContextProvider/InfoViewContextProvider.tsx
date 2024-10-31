import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useReducer,
} from "react";
import { contextReducer, InFoViewActions } from "./InfoViewReducer";
import { useIntl } from "react-intl";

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
  error: {title: "", message: ""},
  message: {title: "", message: ""},
};

const InfoViewContext = createContext<InfoViewData>(ContextState);

const InfoViewActionsContext = createContext<InfoViewActions>({
  fetchStart: () => {},
  fetchSuccess: () => {},
  fetchError: (error: { title?: string; message: string }) => {}, 
  showMessage: (message: { title?: string; message: string }) => {},
  clearInfoView: () => {},
});

export const useInfoViewContext = () => useContext(InfoViewContext);
export const useInfoViewActionsContext = () => useContext(InfoViewActionsContext);

type InfoViewContextProviderProps = {
  children: ReactNode;
};

const InfoViewContextProvider: React.FC<InfoViewContextProviderProps> = (props) => {
  const { messages } = useIntl();
  const [state, dispatch] = useReducer(
    contextReducer,
    ContextState,
    () => ContextState
  );

  const fetchStart = useCallback(() => {
    dispatch({ type: InFoViewActions.FETCH_STARTS });
  }, []);

  const fetchSuccess = useCallback(() => {
    dispatch({ type: InFoViewActions.FETCH_SUCCESS });
  }, []);

  const showMessage = useCallback((message: { title?: string; message: string }) => {
    const title = message.title !== undefined ? message.title : messages["common.notifications"] as string;
    dispatch({ type: InFoViewActions.SET_MESSAGE, payload: { title, message: message.message } });
  }, []);
  
  const fetchError = useCallback((error: { title?: string; message: string }) => {
    const title = error.title !== undefined ? error.title : messages["common.fail.notifications"] as string;
    dispatch({ type: InFoViewActions.SET_ERROR, payload: { title, message: error.message } });
  }, []);
  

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
