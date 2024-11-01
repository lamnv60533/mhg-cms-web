import { InfoViewData } from "./InfoViewContextProvider";

export const InFoViewActions = {
  FETCH_STARTS: "FETCH_STARTS",
  FETCH_SUCCESS: "FETCH_SUCCESS",
  SET_MESSAGE: "SET_MESSAGE",
  SET_ERROR: "SET_ERROR",
  CLEAR_INFOVIEW: "CLEAR_INFOVIEW",
} as const;

export function contextReducer(state: InfoViewData, action: any) {
  switch (action.type) {
    case InFoViewActions.FETCH_STARTS: {
      return {
        ...state,
        loading: true,
        message: {
          title: "",
          message: "",
        },
        error: {
          title: "",
          message: "",
        },
      };
    }
    case InFoViewActions.FETCH_SUCCESS: {
      return {
        ...state,
        loading: false,
        message: {
          title: action.payload.title || state.message.title,
          message: action.payload.message || state.message.message,
        },
        error: {
          title: "",
          message: "",
        },
      };
    }
    case InFoViewActions.SET_MESSAGE: {
      return {
        ...state,
        loading: false,
        message: action.payload,
        error: {
          title: "",
          message: "",
        },
      };
    }
    case InFoViewActions.SET_ERROR: {
      return {
        ...state,
        loading: false,
        message: {
          title: "",
          message: "",
        },
        error: action.payload,
      };
    }
    case InFoViewActions.CLEAR_INFOVIEW: {
      return {
        ...state,
        loading: false,
        message: {
          title: "",
          message: "",
        },
        error: {
          title: "",
          message: "",
        },
      };
    }
    default:
      return state;
  }
}
