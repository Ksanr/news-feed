import React, { useEffect, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchFirstRequested, fetchMoreRequested } from '../store/newsSlice';
import NewsCard from './NewsCard';
import Spinner from './Spinner';

const NewsFeed = () => {
  const dispatch = useDispatch();
  const { items, loading, hasMore } = useSelector((state) => state.news);
  const sentinelRef = useRef(null);
  const observerRef = useRef(null);

  // Первичная загрузка
  useEffect(() => {
    dispatch(fetchFirstRequested());
  }, [dispatch]);

  // Настройка IntersectionObserver
  useEffect(() => {
    // Если нет новых записей или идёт загрузка — не создаём наблюдатель
    if (!hasMore || loading) {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }
      return;
    }

    // Отключаем предыдущий наблюдатель, если был
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(
      (entries) => {
        // Когда sentinel становится видимым и ещё есть данные и нет загрузки
        if (entries[0].isIntersecting && hasMore && !loading) {
          const lastId = items.length > 0 ? items[items.length - 1].id : null;
          if (lastId !== null) {
            dispatch(fetchMoreRequested(lastId));
          }
        }
      },
      {
        rootMargin: '200px', // срабатывает за 200px до появления в области видимости
      }
    );

    if (sentinelRef.current) {
      observerRef.current.observe(sentinelRef.current);
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [items, hasMore, loading, dispatch]);

  // Если новостей нет и не загружается — пустая лента
  if (!items.length && !loading) {
    return <div className="empty-feed">Новостей пока нет</div>;
  }

  return (
    <div className="news-feed">
      {items.map((item) => (
        <NewsCard key={item.id} news={item} />
      ))}
      {/* Индикатор загрузки */}
      {loading && <Spinner />}
      {/* Элемент-наблюдатель, который появляется внизу списка */}
      {hasMore && !loading && <div ref={sentinelRef} style={{ height: '20px' }} />}
    </div>
  );
};

export default NewsFeed;