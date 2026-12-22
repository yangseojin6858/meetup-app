"use client";

import { useId, useState } from "react";

const meetings = [
  { id: "running", supplies: "수건, 운동복, 샤워용품, 물통, 프로틴, 부스터", title: "WE GO GYM", category: "운동", time: "토요일 09:00", place: "GOLD GYM", description: "근력키우실분 모집중!", icon: <MuscleArt />, tone: "green" },
  { id: "web-study", supplies: "노트북, 충전기", title: "웹 개발 스터디", category: "스터디", time: "일요일 14:00", place: "학습실 201호", description: "미래를 이끌어갈 인간지능 모집중!", icon: <CodeArt />, tone: "blue" },
  { id: "reading", supplies: "소화제, 돈", title: "맛짐탐방", category: "취미", time: "금요일 19:00", place: "삼지구", description: "읽고 있는 책을 소개하고 이야기하는 모임", icon: <MealArt />, tone: "orange" },
];

function CodeArt() {
  return (
    <svg className="code-art" viewBox="0 0 300 180" aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g className="brace-left">
          <path d="M86 23Q63 23 63 45V65Q63 87 46 90Q63 93 63 115V135Q63 157 86 157" stroke="#a8bfc0" strokeWidth="19" transform="translate(3 5)" />
          <path d="M86 23Q63 23 63 45V65Q63 87 46 90Q63 93 63 115V135Q63 157 86 157" stroke="#754931" strokeWidth="22" />
          <path d="M86 23Q63 23 63 45V65Q63 87 46 90Q63 93 63 115V135Q63 157 86 157" stroke="#f6c18c" strokeWidth="16" />
          <path d="M77 29Q69 33 69 44" stroke="#fff0cc" strokeWidth="4" />
        </g>
        <g className="brace-right">
          <path d="M214 23Q237 23 237 45V65Q237 87 254 90Q237 93 237 115V135Q237 157 214 157" stroke="#a8bfc0" strokeWidth="19" transform="translate(3 5)" />
          <path d="M214 23Q237 23 237 45V65Q237 87 254 90Q237 93 237 115V135Q237 157 214 157" stroke="#754931" strokeWidth="22" />
          <path d="M214 23Q237 23 237 45V65Q237 87 254 90Q237 93 237 115V135Q237 157 214 157" stroke="#f6c18c" strokeWidth="16" />
          <path d="M221 29Q231 33 231 44" stroke="#fff0cc" strokeWidth="4" />
        </g>
      </g>
      <g textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="800" fill="#754931">
        <text x="150" y="48" fontSize="20">JAVA</text>
        <text x="150" y="78" fontSize="20">PYTHON</text>
        <text x="150" y="108" fontSize="20">C++</text>
        <text x="150" y="138" fontSize="20">AI</text>
      </g>
    </svg>
  );
}

function MuscleArt() {
  const armId = useId();
  return (
    <svg className="muscle-art" viewBox="0 0 300 180" aria-hidden="true">
      <defs>
        <path id={armId} d="M84 59 78 42Q76 36 82 30L102 14Q107 10 114 13L141 24Q147 27 145 34L141 46Q139 52 130 51Q130 59 122 60L110 61 109 73Q128 90 132 112C149 76 187 69 209 93Q235 94 241 117C250 150 218 168 180 160Q151 155 126 161L83 165Q58 166 59 144Q60 112 74 85Z" />
      </defs>
      <use href={`#${armId}`} fill="#afc6aa" transform="translate(2 6)" />
      <use href={`#${armId}`} fill="#f6c18c" />
      <path fill="#e49b69" d="M61 135Q69 154 94 150L130 145Q157 141 178 147Q225 155 241 120C246 151 216 166 180 160Q151 155 126 161L83 165Q55 166 61 135Z" />
      <g fill="none" stroke="#754931" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <use href={`#${armId}`} />
        <path d="M84 59Q92 66 110 61M130 51L111 44Q105 41 109 35Q112 31 118 34L130 38M120 34L123 27M132 38L135 32M110 44L103 48" />
        <path d="M132 112Q129 121 119 125M209 93Q215 99 216 106M150 137Q175 147 195 132" />
        <path d="M151 104Q166 88 184 92M80 109L86 93M92 35L105 24" stroke="#fff0cc" strokeWidth="5" />
      </g>
    </svg>
  );
}

function MealArt() {
  return (
    <svg className="meal-art" viewBox="0 0 300 180" aria-hidden="true">
      <g stroke="#754931" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="152" cy="96" r="77" fill="#d9b899" stroke="none" />
        <circle cx="150" cy="89" r="76" fill="#fffaf0" />
        <circle cx="150" cy="89" r="62" fill="#f4e6d4" stroke="#cf9c72" />
        <path fill="#fffef9" d="M109 75C101 52 135 32 154 46C172 57 196 48 197 78C198 91 207 103 190 115C174 126 171 142 149 135C124 126 99 137 99 107C99 93 114 89 109 75Z" />
        <circle cx="151" cy="89" r="24" fill="#ffbc24" stroke="#d9cc14" />
        <path d="M138 83Q141 75 150 75" fill="none" stroke="#fff1ae" strokeWidth="5" />
        <g className="spoon">
          <path fill="#b6ced0" d="M39 74C16 66 25 23 43 23S70 66 47 74L50 148A7 7 0 0 1 36 148Z" />
          <path d="M35 48Q35 39 41 34" fill="none" stroke="#fff" />
        </g>
        <g className="fork">
          <path fill="#b6ced0" d="M242 25V58Q242 69 253 73L250 148A7 7 0 0 0 264 148L261 73Q272 69 272 58V25L267 50H262V25L257 50H252V25L247 50H242Z" />
        </g>
      </g>
    </svg>
  );
}

export default function Home() {
  const [category, setCategory] = useState("전체");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const categories = ["전체", "운동", "스터디", "취미"];
  const [search, setSearch] = useState("");
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);

  function toggleFavorite(meetingId: string) {
    setFavoriteIds((ids) =>
      ids.includes(meetingId) ? ids.filter((id) => id !== meetingId) : [...ids, meetingId],
    );
  }

  const relatedTerms: Record<string, string[]> = {
    운동: ["헬스", "프로틴", "근력", "웨이트", "피트니스", "gym"],
    스터디: ["공부", "개발", "코딩", "프로그래밍", "웹", "java", "python", "c++", "ai"],
    취미: ["맛집", "맛집탐방", "음식", "식사", "맛집 투어", "먹방", "독서", "책"],
  };
  const query = search.trim().toLocaleLowerCase();
  const visibleMeetings = meetings.filter((meeting) => {
    const matchesCategory = category === "전체" || meeting.category === category;
    const matchesFavorites = !showFavorites || favoriteIds.includes(meeting.id);
    const searchable = [meeting.title, meeting.category, meeting.description, meeting.supplies, meeting.place, ...(relatedTerms[meeting.category] ?? [])];
    return matchesCategory && matchesFavorites && (!query || searchable.some((term) => term.toLocaleLowerCase().includes(query)));
  });
  const selected = meetings.find((meeting) => meeting.id === selectedId);

  return (
    <div className="site">
      <header className="header"><a className="brand" href="#top"><span className="brand-mark">ㅎ</span>모임한칸<span className="brand-dot">.</span></a></header>
      <main id="top">
        <section className="hero">
          <div className="hero-copy"><p className="eyebrow"><span /> 우리 동네, 새로운 연결</p><h1>좋아하는 일로<br /><em>한 칸 더 가까이.</em></h1><p className="hero-description">혼자여도 좋지만, 함께라서 더 즐거운 시간.<br />일상에 작은 설렘을 채워줄 모임을 만나보세요.</p><div className="hero-actions"><a className="hero-button" href="#meetings">다른 모임 구경하기 <span>↗</span></a><a className="hero-button popular-button" href="#popular-meetings">이번주 인기모임 <span>↗</span></a></div></div>
          <div className="hero-art" aria-hidden="true"><div className="art-circle"><span className="art-sparkle">✳</span><span className="art-center">같이의<br />가치</span><span className="art-small">OUR LITTLE<br />MOMENTS</span></div><span className="art-star">✦</span><span className="art-label">좋은 사람들과<br />좋은 시간</span></div>
        </section>
        <section className="meetings" id="meetings"><div className="section-top"><div><p className="section-kicker">FIND YOUR PEOPLE <span>✳</span></p><h2 id="popular-meetings">어떤 모임이 기다릴까요?</h2><p>관심 가는 모임을 살펴보고 나에게 맞는 시간을 찾아보세요.</p></div><span className="count">전체 모임 <strong>{String(visibleMeetings.length).padStart(2, "0")}</strong></span></div>
          <div className="meeting-controls">
            <div className="category-filters" role="group" aria-label="모임 분류">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => { setCategory(item); setSelectedId(null); }}>{item}</button>)}</div>
            <input className="meeting-search" type="search" aria-label="모임 검색" placeholder="모임 또는 관심사 검색" value={search} onChange={(event) => { setSearch(event.target.value); setSelectedId(null); }} />
          </div>
          {visibleMeetings.length === 0 && (
            <p className="search-empty" role="status">
              {showFavorites && favoriteIds.length === 0
                ? "찜한 모임이 없습니다."
                : "검색 결과가 없습니다. 다른 검색어나 분류를 선택해 보세요."}
            </p>
          )}
          <div className="cards">
            {visibleMeetings.map((meeting, index) => {
              const isFavorite = favoriteIds.includes(meeting.id);

              return (
                <article className="card" key={meeting.id}>
                  <div className={`card-art ${meeting.tone}${selectedId === meeting.id ? " is-moving" : ""}`} aria-hidden="true">
                    <span className="card-number">0{index + 1} / MEETUP</span>
                    {meeting.icon}
                    <span className="art-caption">A LITTLE<br />BETTER TOGETHER</span>
                  </div>
                  <div className="card-body">
                    <span className={`category ${meeting.tone}`}>{meeting.category}</span>
                    <h3>{meeting.title}</h3>
                    <p className="card-description">{meeting.description}</p>
                    <div className="card-info">
                      <p><span>일시</span>{meeting.time}</p>
                      <p><span>장소</span>{meeting.place}</p>
                    </div>
                    <div className="card-actions">
                      <button className="detail-button" type="button" onClick={() => setSelectedId(meeting.id)} aria-label={`${meeting.title} 상세 보기`}>
                        상세 보기 <span>↗</span>
                      </button>
                      <button className="favorite-button" type="button" onClick={() => toggleFavorite(meeting.id)} aria-label={`${meeting.title} 관심`} aria-pressed={isFavorite}>
                        <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="favorites-controls">
            <button className="favorites-filter" type="button" aria-pressed={showFavorites} onClick={() => setShowFavorites((active) => !active)}>
              찜한 목록
            </button>
          </div>
        </section>
        {selected && <section className={`detail-section ${selected.tone}`} aria-labelledby="detail-title" aria-live="polite"><div><p className="section-kicker">MEETUP DETAILS <span>✳</span></p><span className={`category ${selected.tone}`}>{selected.category}</span><h2 id="detail-title">{selected.title}</h2><p>{selected.description}</p><dl><div><dt>일시</dt><dd>{selected.time}</dd></div><div><dt>장소</dt><dd>{selected.place}</dd></div><div><dt>준비물</dt><dd>{selected.supplies}</dd></div></dl></div><div className={`detail-art ${selected.tone}`} aria-hidden="true">{selected.icon}</div><button className="close-button" type="button" onClick={() => setSelectedId(null)}>상세 닫기 ×</button></section>}
      </main>
      <footer><a className="brand footer-brand" href="#top"><span className="brand-mark">ㅎ</span>모임한칸<span className="brand-dot">.</span></a><p>우리의 일상에 함께하는 즐거움을 한 칸.</p><span>© 모임한칸</span></footer>
    </div>
  );
}
