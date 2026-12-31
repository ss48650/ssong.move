/*
  ssong.move × 송매력 24/7 — 제휴샵 아이템 데이터

  새 아이템을 추가할 때는 아래 배열에 객체 하나만 추가하면 됩니다.
  - id: 화면에 보이는 번호 (예: "05"). 검색으로도 찾을 수 있어요.
  - cat: 카테고리 ("홈카페" | "홈케어" | "러닝·운동" | "리빙")
  - status: "live" (후기·링크 연동됨) 또는 "draft" (자리만 잡아둔 예시)
  - art: 썸네일 일러스트 (index.html 안의 인라인 SVG id). 사용 가능: "coffee", "massager", "sneakers", "tumbler"
  - blogUrl / buyUrl: 비워 두면 "연결 예정" 비활성 버튼으로 표시됩니다.
*/
const ITEMS = [
  {
    id: "01",
    cat: "홈카페",
    status: "live",
    title: "제니퍼룸 전자동 커피머신 (오트밀 JR-EM0212WHDP)",
    reason: "6개월 실사용 솔직 후기 · 소음/찌꺼기 관리 팁과 장단점 정리",
    note: "구매 당시 326,000원 (네이버 포인트 적립 별도 · 밀크스팀 없는 모델)",
    art: "coffee",
    blogUrl: "https://m.blog.naver.com/ss48650/224420326077",
    blogLabel: "6개월 후기 보기",
    buyUrl: "https://naver.me/5ECF7J8O",
    buyLabel: "구매처 보기"
  },
  {
    id: "02",
    cat: "홈케어",
    status: "live",
    title: "웰247 바디컷튠핏 V2",
    reason: "3개월 실사용 후기 · 흡입 강도(3~4단계)·아이스 모드·피부 반응 주의점",
    note: "블로그 글 연동 완료 (제휴 링크 연결 대기)",
    art: "massager",
    blogUrl: "https://m.blog.naver.com/ss48650/224424218950",
    blogLabel: "3개월 후기 보기",
    buyUrl: "",
    buyLabel: "제휴 링크 연결 예정"
  },
  {
    id: "03",
    cat: "러닝·운동",
    status: "draft",
    title: "러닝 필수템 자리 (예시)",
    reason: "ssong.move 릴스·피드에 올라간 러닝화/양말/워치 후기 연동 자리",
    note: "예시 슬롯",
    art: "sneakers",
    blogUrl: "",
    blogLabel: "후기 글 연결 예정",
    buyUrl: "",
    buyLabel: "제휴 링크 연결 예정"
  },
  {
    id: "04",
    cat: "리빙",
    status: "draft",
    title: "데일리 살림템 자리 (예시)",
    reason: "내돈내산 정착템 번호별 모음 자리 · 쿠팡/쇼핑커넥트 링크 연결",
    note: "예시 슬롯",
    art: "tumbler",
    blogUrl: "",
    blogLabel: "후기 글 연결 예정",
    buyUrl: "",
    buyLabel: "제휴 링크 연결 예정"
  }
];
