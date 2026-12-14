// BookCard 컴포넌트: 책 한 권의 정보를 카드 형태로 렌더링
export default function BookCard({
  emoji = "📘",
  title,
  author,
  pages = 0,
  desc = "",
  rating = 0,
  status = "읽는 중",
  isBest = false,
}) {
  // 0~5 범위 안전 처리
  const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));
  const starsText = "★".repeat(safeRating) + "☆".repeat(5 - safeRating);

  // style 객체 사용 요구사항 반영
  const ratingStyle = {
    color: "#f59e0b",
    fontSize: "0.95rem",
    letterSpacing: "1px",
    lineHeight: 1.2,
  };

  const badgeStyle = {
    backgroundColor: "#1e3a8a",
    color: "#ffffff",
  };

  return (
    <article className="book-card">
      {/* JSX 주석: 책 제목 및 BEST 배지 영역 */}
      <div className="book-card-top">
        <div className="book-title-row">
          <h3 className="book-title">{title}</h3>
          {isBest && (
            <span className="best-badge" style={badgeStyle}>
              BEST
            </span>
          )}
        </div>
        <p className="book-author">{author}</p>
      </div>

      <div className="book-card-bottom">
        {/* 별점 표시: 특수문자 ★, ☆ 사용 및 CSS/style로 색상 제어 */}
        <div className="book-rating" style={ratingStyle} aria-label={`별점 ${safeRating}점`}>
          {starsText}
        </div>

        {/* 읽음 상태 및 페이지/메모 정보 */}
        <div className="book-status">
          <span className="status-icon">{emoji}</span>
          <span>{status}</span>
          <span className="book-pages">· {pages}p</span>
        </div>

        {desc && <p className="book-desc">{desc}</p>}
      </div>
    </article>
  );
}
