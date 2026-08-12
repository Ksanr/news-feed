const BASE_URL = 'http://localhost:7070/api/news';

export const fetchFirstNews = async () => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error(`Ошибка загрузки: ${res.status}`);
  return res.json();
};

export const fetchMoreNews = async (lastSeenId) => {
  const url = `${BASE_URL}?lastSeenId=${lastSeenId}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Ошибка загрузки: ${res.status}`);
  return res.json();
};