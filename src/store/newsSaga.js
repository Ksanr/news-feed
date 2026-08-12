import { call, put, takeLatest, delay } from 'redux-saga/effects';
import { fetchFirstNews, fetchMoreNews } from '../api/newsApi';
import {
  fetchFirstRequested,
  fetchFirstSucceeded,
  fetchMoreRequested,
  fetchMoreSucceeded,
} from './newsSlice';

function* handleFetchFirst() {
  while (true) {
    try {
      const data = yield call(fetchFirstNews);
      yield put(fetchFirstSucceeded(data));
      break;
    } catch (error) {
      yield delay(3000); // ждём 3 секунды и повторяем
    }
  }
}

function* handleFetchMore(action) {
  const lastSeenId = action.payload;
  while (true) {
    try {
      const data = yield call(fetchMoreNews, lastSeenId);
      yield put(fetchMoreSucceeded(data));
      break;
    } catch (error) {
      yield delay(3000);
    }
  }
}

export function* watchNews() {
  yield takeLatest(fetchFirstRequested.type, handleFetchFirst);
  yield takeLatest(fetchMoreRequested.type, handleFetchMore);
}