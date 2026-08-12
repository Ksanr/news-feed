import { all } from 'redux-saga/effects';
import { watchNews } from './newsSaga';

export function* rootSaga() {
  yield all([watchNews()]);
}