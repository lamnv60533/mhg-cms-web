import { InfoViewData } from "./InfoViewContextProvider";

export const InFoViewActions = {
  FETCH_STARTS: "FETCH_STARTS",
  FETCH_SUCCESS: "FETCH_SUCCESS",
  SET_MESSAGE: "SET_MESSAGE",
  SET_ERROR: "SET_ERROR",
  SET_INFO: "SET_INFO",
  SET_WARNING: "SET_WARNING",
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
        info: {
          title: "",
          message: "",
        },
        error: {
          title: "",
          message: "",
        },
        warning: {
          title: "",
          message: "",
        }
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
        info: {
          title: "",
          message: "",
        },
        warning: {
          title: "",
          message: "",
        }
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
        info: {
          title: "",
          message: "",
        },
        warning: {
          title: "",
          message: "",
        }
      };
    }
    case InFoViewActions.SET_INFO: {
      return {
        ...state,
        loading: false,
        info: action.payload,
        message: {
          title: "",
          message: "",
        },
        error: {
          title: "",
          message: "",
        },
        warning: {
          title: "",
          message: "",
        }
      };
    }
    case InFoViewActions.SET_WARNING: {
      return {
        ...state,
        loading: false,
        warning: action.payload,
        message: {
          title: "",
          message: "",
        },
        error: {
          title: "",
          message: "",
        },
        info: {
          title: "",
          message: "",
        }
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
        info: {
          title: "",
          message: "",
        },
        warning: {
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
        info: {
          title: "",
          message: "",
        },
        error: {
          title: "",
          message: "",
        },
        warning: {
          title: "",
          message: "",
        }
      };
    }
    default:
      return state;
  }
}
