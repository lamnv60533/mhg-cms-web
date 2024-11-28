import AppLoader from "../AppLoader";
import AppMessageView from "../AppMessageView";
// import { useDispatch, useSelector } from 'react-redux';
// import { hideMessage } from "@crema/redux-toolkit/actions";
import {
  useInfoViewActionsContext,
  useInfoViewContext
} from "@crema/context/AppContextProvider/InfoViewContextProvider";

const AppInfoView = () => {
  // Only for Context APIs
  const { error, loading, message, info, warning } = useInfoViewContext();

  const { clearInfoView } = useInfoViewActionsContext();

  const showMessage = () => {
    return (
      <AppMessageView
        variant="success"
        title={message.title?.toString()}
        message={message.message?.toString()}
        clearInfoView={clearInfoView}
      />
    );
  };

  const showInfo = () => {
    return (
      <AppMessageView
        variant="info"
        title={info.title?.toString()}
        message={info.message?.toString()}
        clearInfoView={clearInfoView}
      />
    );
  };

  const showWarning = () => {
    return (
      <AppMessageView
        variant="warning"
        title={warning.title?.toString()}
        message={warning.message?.toString()}
        clearInfoView={clearInfoView}
      />
    );
  };

  const showError = () => {
    return (
      <AppMessageView
        variant="error"
        title={error.title?.toString()}
        message={error.message?.toString()}
        clearInfoView={clearInfoView}
      />
    );
  };
  return (
    <>
      {loading && <AppLoader />}
      {message && showMessage()}
      {info && showInfo()}
      {warning && showWarning()}
      {error && showError()}
    </>
  );
};

export default AppInfoView;
