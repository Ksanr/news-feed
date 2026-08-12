import React from 'react';

const decodeHtmlEntities = (html) => {
  const txt = document.createElement('textarea');
  txt.innerHTML = html;
  return txt.value;
};

const NewsCard = ({ news }) => {
  const {
    date,
    text,
    likes,
    comments,
    reposts,
    views,
    attachments,
  } = news;

  const formattedDate = new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date * 1000));

  const imageAttachment = attachments?.find((att) => att.type === 'photo');
  const imageUrl = imageAttachment?.photo?.sizes?.slice(-1)[0]?.url;

  const linkAttachment = attachments?.find((att) => att.type === 'link');
  const linkUrl = linkAttachment?.link?.url;
  const linkTitle = linkAttachment?.link?.title;

  const decodedText = decodeHtmlEntities(text);

  return (
    <div className="news-card">
      <div className="news-card__header">
        <span className="news-card__date">{formattedDate}</span>
      </div>
      <div className="news-card__body">
        <p className="news-card__text">{decodedText}</p>
        {imageUrl && (
          <img
            src={imageUrl}
            alt="Изображение"
            className="news-card__image"
            onError={(e) => (e.target.style.display = 'none')}
          />
        )}
        {linkUrl && (
          <a
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="news-card__link"
          >
            {linkTitle || 'Ссылка'}
          </a>
        )}
      </div>
      <div className="news-card__footer">
        <span>❤️ {likes?.count ?? 0}</span>
        <span>💬 {comments?.count ?? 0}</span>
        <span>🔁 {reposts?.count ?? 0}</span>
        <span>👁️ {views?.count ?? 0}</span>
      </div>
    </div>
  );
};

export default NewsCard;