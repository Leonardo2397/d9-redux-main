import { SET_JOBS, CLEAR_JOBS } from "../actionTypes";

const initialState = {
  results: [],
};

const jobsReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_JOBS:
      return {
        ...state,
        results: action.payload,
      };

    case CLEAR_JOBS:
      return {
        ...state,
        results: [],
      };

    default:
      return state;
  }
};

export default jobsReducer;
