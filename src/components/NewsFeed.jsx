import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFirstRequested, fetchMoreRequested } from '../store/newsSlice';
import NewsCard from './NewsCard';
import LoadMoreButton from './LoadMoreButton';
import Spinner from './Spinner';

const NewsFeed = () => {
  const dispatch = useDispatch();
  const { items, loading, hasMore } = useSelector((state) => state.news);

  useEffect(() => {
    dispatch(fetchFirstRequested());
  }, [dispatch]);

  const handleLoadMore = () => {
    const lastSeenId = items.length > 0 ? items[items.length - 1].id : null;
    if (lastSeenId !== null) {
      dispatch(fetchMoreRequested(lastSeenId));
    }
  };

  // Если новостей нет и не загружается — возможно, пустая лента
  if (!items.length && !loading) {
    return <div className="empty-feed">Новостей пока нет</div>;
  }

  return (
    <div className="news-feed">
      {items.map((item) => (
        <NewsCard key={item.id} news={item} />
      ))}
      {loading && <Spinner />}
      <LoadMoreButton
        onClick={handleLoadMore}
        loading={loading}
        hasMore={hasMore}
      />
    </div>
  );
};

export default NewsFeed;