import {
  ADD_TO_FAVOURITES,
  REMOVE_FROM_FAVOURITES,
  SET_JOBS,
  CLEAR_JOBS,
} from "./actionTypes";

// action creators per preferiti
export const addToFavourites = (company) => ({
  type: ADD_TO_FAVOURITES,
  payload: company,
});

export const removeFromFavourites = (company) => ({
  type: REMOVE_FROM_FAVOURITES,
  payload: company,
});

// action creator per impostare i jobs nella store
export const setJobs = (jobs) => ({
  type: SET_JOBS,
  payload: jobs,
});

export const clearJobs = () => ({
  type: CLEAR_JOBS,
});

// thunk action creator per fetchare i jobs (ricerca)
export const fetchJobs = (query) => {
  return async (dispatch) => {
    dispatch(clearJobs()); // opzionale, puliamo i risultati prima di nuova fetch

    try {
      const response = await fetch(
        `https://strive-benchmark.herokuapp.com/api/jobs?search=${query}&limit=20`
      );
      if (response.ok) {
        const { data } = await response.json();
        dispatch(setJobs(data));
      } else {
        alert("Error fetching results");
      }
    } catch (error) {
      console.log(error);
    }
  };
};
