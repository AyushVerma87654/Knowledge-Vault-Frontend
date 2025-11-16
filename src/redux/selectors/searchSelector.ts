import { createSelector } from "@reduxjs/toolkit";
import { AppState } from "../store";

export const searchStateSelector = (state: AppState) => state.search;

export const searchResultsSelector = createSelector(
  [searchStateSelector],
  (state) => state.searchResults
);

export const searchResultsMapSelector = createSelector(
  [searchResultsSelector],
  (searchResults) => Object.values(searchResults)
);

export const searchedKeywordSelector = createSelector(
  [searchStateSelector],
  (state) => state.searchedKeyword
);

export const searchedKeywordResultsEntitiesSelector = createSelector(
  [searchStateSelector],
  (state) => state.searchedKeywordResultsEntities
);

export const searchedKeywordResultsMapIdsSelector = createSelector(
  [searchedKeywordSelector, searchedKeywordResultsEntitiesSelector],
  (searchedKeyword, searchedKeywordResultsEntities) =>
    searchedKeywordResultsEntities[searchedKeyword]
);

export const searchedKeywordResultsMapSelector = createSelector(
  [searchResultsSelector, searchedKeywordResultsMapIdsSelector],
  (searchResults, searchedKeywordResultsMapIds) =>
    searchedKeywordResultsMapIds?.map((id) => searchResults[id])
);

export const searchLoadingSelector = createSelector(
  [searchStateSelector],
  (state) => state.loading
);

export const searchMessageSelector = createSelector(
  [searchStateSelector],
  (state) => state.message
);
