import { all, fork } from "redux-saga/effects";
import searchSaga from "./searchSaga";

function* rootSaga() {
  yield all([fork(searchSaga)]);
}

export default rootSaga;
