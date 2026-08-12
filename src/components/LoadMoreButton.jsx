import React from 'react';

const LoadMoreButton = ({ onClick, loading, hasMore }) => {
  if (!hasMore) return null;
  return (
    <button className="load-more-btn" onClick={onClick} disabled={loading}>
      {loading ? 'Загрузка...' : 'К предыдущим записям'}
    </button>
  );
};

export default LoadMoreButton;