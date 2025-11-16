import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { SearchResults, SearchResultsResponse } from "../../models/search";

export type SearchState = {
  searchResults: SearchResults;
  searchedKeyword: string;
  searchedKeywordResultsEntities: Record<string, string[]>;
  loading: boolean;
  message: string;
};

const initialState: SearchState = {
  searchResults: {},
  searchedKeyword: "",
  searchedKeywordResultsEntities: {},
  loading: false,
  message: "",
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    getSearchResultsInitiated,
    getSearchResultsCompleted,
    getSearchResultsError,
    fileUploadInitiated,
    fileUploadCompleted,
    fileUploadError,
  },
});

const { actions, reducer: searchReducer } = searchSlice;

export const {
  getSearchResultsInitiated: getSearchResultsInitiatedAction,
  getSearchResultsCompleted: getSearchResultsCompletedAction,
  getSearchResultsError: getSearchResultsErrorAction,
  fileUploadInitiated: fileUploadInitiatedAction,
  fileUploadCompleted: fileUploadCompletedAction,
  fileUploadError: fileUploadErrorAction,
} = actions;

export default searchReducer;

function getSearchResultsInitiated(
  state: SearchState,
  action: PayloadAction<string>
) {
  state.searchedKeyword = action.payload;
  state.loading = true;
}

function getSearchResultsCompleted(
  state: SearchState,
  action: PayloadAction<SearchResultsResponse>
) {
  state.searchedKeywordResultsEntities[state.searchedKeyword] =
    action.payload.searchResults.map((searchResult) => searchResult.id);
  action.payload.searchResults.forEach((searchResult) => {
    state.searchResults[searchResult.id] = searchResult;
  });
  state.loading = false;
}

function getSearchResultsError(
  state: SearchState,
  action: PayloadAction<{ error: string }>
) {
  state.message = action.payload.error;
  state.loading = false;
}

function fileUploadInitiated(state: SearchState, _action: PayloadAction<File>) {
  state.loading = true;
}

function fileUploadCompleted(
  state: SearchState,
  action: PayloadAction<{ message: string }>
) {
  state.message = action.payload.message;
  state.loading = false;
}

function fileUploadError(
  state: SearchState,
  action: PayloadAction<{ error: string }>
) {
  state.message = action.payload.error;
  state.loading = false;
}
