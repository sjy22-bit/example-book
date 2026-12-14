import BookCard from "../components/BookCard";
import Shelf from "../components/Shelf";

const BOOKS = [
  {
    id: 1,
    shelf: "소설",
    emoji: "✅",
    title: "아몬드",
    author: "손원평",
    pages: 264,
    desc: "감정을 느끼지 못하는 소년의 성장 이야기",
    rating: 5,
    status: "다 읽음",
    isBest: true,
  },
  {
    id: 2,
    shelf: "소설",
    emoji: "✅",
    title: "불편한 편의점",
    author: "김호연",
    pages: 268,
    desc: "청파동 골목 편의점에서 이어지는 따뜻한 인연",
    rating: 4,
    status: "다 읽음",
    isBest: false,
  },
  {
    id: 3,
    shelf: "소설",
    emoji: "📖",
    title: "달러구트 꿈 백화점",
    author: "이미예",
    pages: 296,
    desc: "잠들어야만 입장할 수 있는 신비한 백화점",
    rating: 3,
    status: "읽는 중",
    isBest: false,
  },
  {
    id: 4,
    shelf: "추천 및 읽고 싶은 책",
    emoji: "✅",
    title: "어린이라는 세계",
    author: "김소영",
    pages: 244,
    desc: "어린이를 독립된 인격으로 바라보는 시선",
    rating: 5,
    status: "다 읽음",
    isBest: false,
  },
  {
    id: 5,
    shelf: "추천 및 읽고 싶은 책",
    emoji: "✅",
    title: "모던 자바스크립트 Deep Dive",
    author: "이웅모",
    pages: 960,
    desc: "자바스크립트 동작 원리와 핵심 개념 정리",
    rating: 5,
    status: "다 읽음",
    isBest: false,
  },
  {
    id: 6,
    shelf: "추천 및 읽고 싶은 책",
    emoji: "📘",
    title: "클린 코드",
    author: "로버트 C. 마틴",
    pages: 584,
    desc: "읽기 좋고 유지보수하기 쉬운 코드 작성법",
    rating: 4,
    status: "읽고 싶은 책",
    isBest: false,
  },
  {
    id: 7,
    shelf: "추천 및 읽고 싶은 책",
    emoji: "📘",
    title: "함께 자라기",
    author: "김창준",
    pages: 220,
    desc: "개발자 역량과 협업 문화에 대한 통찰",
    rating: 4,
    status: "읽고 싶은 책",
    isBest: false,
  },
];

export default function HomePage() {
  const totalCount = BOOKS.length; // 7
  const completedCount = BOOKS.filter((b) => b.status === "다 읽음").length; // 4
  const progressPercent = Math.round((completedCount / totalCount) * 100); // 57

  const fiveStarBooks = BOOKS.filter((b) => b.rating === 5).map((b) => b.title);
  const novelBooks = BOOKS.filter((b) => b.shelf === "소설");
  const wishOrRecommendedBooks = BOOKS.filter(
    (b) => b.shelf === "추천 및 읽고 싶은 책"
  );

  return (
    <main className="page-container">
      <header className="page-header">
        <span className="header-icon" aria-hidden="true">
          📚
        </span>
        <h1 className="page-title">나의 책장</h1>
      </header>

      {/* 상단 요약 배지 */}
      <div className="summary-pills">
        <div className="summary-pill">
          전체 <strong>{totalCount}권</strong>
        </div>
        <div className="summary-pill">
          다 읽은 책 <strong>{completedCount}권</strong>
        </div>
        <div className="summary-pill">
          독서 진행률 <strong>{progressPercent}%</strong>
        </div>
      </div>

      {/* 진행률 바 */}
      <div className="progress-track" aria-hidden="true">
        <div
          className="progress-fill"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* 별점 5점 추천 배너 */}
      <div className="five-star-banner">
        <span className="banner-star">★</span>
        <span>
          별점 5점 추천: {fiveStarBooks.join(", ")}
        </span>
      </div>

      {/* 책장 1: 소설 (3) */}
      <Shelf title={`소설 (${novelBooks.length})`}>
        {novelBooks.map((book) => (
          <BookCard
            key={book.id}
            emoji={book.emoji}
            title={book.title}
            author={book.author}
            pages={book.pages}
            desc={book.desc}
            rating={book.rating}
            status={book.status}
            isBest={book.isBest}
          />
        ))}
      </Shelf>

      {/* 책장 2: 읽고 싶은 책 / 5점 도서 */}
      <Shelf title={`읽고 싶은 책 (${wishOrRecommendedBooks.length})`}>
        {wishOrRecommendedBooks.map((book) => (
          <BookCard
            key={book.id}
            emoji={book.emoji}
            title={book.title}
            author={book.author}
            pages={book.pages}
            desc={book.desc}
            rating={book.rating}
            status={book.status}
            isBest={book.isBest}
          />
        ))}
      </Shelf>
    </main>
  );
}
