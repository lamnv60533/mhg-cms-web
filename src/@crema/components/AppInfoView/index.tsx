import DialogGlobal, { dialogRef } from "../AppConfirmDialog";
import AppLoader from "../AppLoader";
import AppMessageView from "../AppMessageView";
// import { useDispatch, useSelector } from 'react-redux';
// import { hideMessage } from "@crema/redux-toolkit/actions";
import {
  useInfoViewActionsContext,
  useInfoViewContext,
} from "@crema/context/AppContextProvider/InfoViewContextProvider";

const AppInfoView = () => {
  // Only for Context APIs
  const { error, loading, message } = useInfoViewContext();

  const { clearInfoView } = useInfoViewActionsContext();

  const showMessage = () => {
    return (
      <AppMessageView
        variant="success"
        title={message.title.toString()}
        message={message.message.toString()}
        clearInfoView={clearInfoView}
      />
    );
  };

  const showError = () => {
    return (
      <AppMessageView
        variant="error"
        title={error.title.toString()}
        message={error.message.toString()}
        clearInfoView={clearInfoView}
      />
    );
  };
  return (
    <>
      {loading && <AppLoader />}
      {message && showMessage()}
      {error && showError()}
    </>
  );
};

export default AppInfoView;
