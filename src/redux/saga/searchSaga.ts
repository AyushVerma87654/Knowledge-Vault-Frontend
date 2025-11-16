import { PayloadAction } from "@reduxjs/toolkit";
import { call, put, takeEvery } from "redux-saga/effects";
import {
  fileUploadCompletedAction,
  fileUploadErrorAction,
  fileUploadInitiatedAction,
  getSearchResultsCompletedAction,
  getSearchResultsErrorAction,
  getSearchResultsInitiatedAction,
} from "../slice/searchSlice";
import { fetchSearchResults, uploadFile } from "../../api/search";
import { ResponsePayload } from "../../models/response";
import { SearchResultsResponse } from "../../models/search";

function* getSearchResults(action: PayloadAction<string>): Generator {
  try {
    const data = (yield call(
      fetchSearchResults,
      action.payload
    )) as any as ResponsePayload<SearchResultsResponse>;
    yield put(getSearchResultsCompletedAction(data.responseDetails));
  } catch (error: any) {
    yield put(getSearchResultsErrorAction(error));
  }
}

function* fileUpload(action: PayloadAction<File>): Generator {
  try {
    const data = (yield call(
      uploadFile,
      action.payload
    )) as any as ResponsePayload<{ message: string }>;
    yield put(fileUploadCompletedAction(data.responseDetails));
  } catch (error: any) {
    yield put(fileUploadErrorAction(error));
  }
}

function* searchSaga() {
  yield takeEvery(getSearchResultsInitiatedAction, getSearchResults);
  yield takeEvery(fileUploadInitiatedAction, fileUpload);
}

export default searchSaga;
