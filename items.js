/*
  ssong.move × 송매력 24/7 — 제휴샵 아이템 데이터

  새 아이템을 추가할 때는 아래 배열에 객체 하나만 추가하면 됩니다.
  - id: 화면에 보이는 번호 (예: "05"). 검색으로도 찾을 수 있어요.
  - cat: 카테고리 ("홈카페" | "홈케어" | "러닝·운동" | "리빙" | "패션·잡화")
  - status: "live" (후기·링크 연동됨) 또는 "draft" (자리만 잡아둔 예시/확인 중)
  - badge: (선택) draft일 때 표시할 배지 문구. 없으면 "예시 자리"
  - art: 썸네일 일러스트 (index.html 안의 인라인 SVG id).
         사용 가능: "coffee", "massager", "sneakers", "tumbler",
                   "belt", "vest", "sunglasses", "longsleeve", "brush", "bag", "desk"
  - blogUrl / buyUrl: 비워 두면 "연결 예정" 비활성 버튼으로 표시됩니다.
*/
const ITEMS = [
  {
    id: "01",
    cat: "러닝·운동",
    status: "live",
    title: "살로몬 펄스벨트 XS (블랙, 러닝벨트)",
    reason: "5~6km 데일리 러닝 후기 · 휴대폰·카드·러닝캔디가 넉넉히 들어가고 버클 없이 몸에 착 붙어 흔들림 없음",
    note: "구매 당시 50,000원 (살로몬 공식 홈페이지 · 2026.7.28 구매)",
    art: "belt",
    blogUrl: "https://m.blog.naver.com/ss48650/224416113611",
    blogLabel: "펄스벨트 후기",
    buyUrl: "https://link.coupang.com/a/g8LdE5OzpQ",
    buyLabel: "구매처 보기"
  },
  {
    id: "02",
    cat: "러닝·운동",
    status: "live",
    title: "살로몬 액티브 스킨4 W 여성 러닝베스트 (블랙 XS · 소프트플라스크 2개 세트)",
    reason: "10K 대회 포함 실사용 후기 · 몸에 착 붙어 흔들림 없고 앞주머니 수납 충분, 여름엔 더워 5~6km엔 벨트가 편함",
    note: "구매 당시 145,000원 (2025.12 살로몬 공식몰 할인 · 소프트플라스크 2개 포함)",
    art: "vest",
    blogUrl: "https://m.blog.naver.com/ss48650/224413845864",
    blogLabel: "러닝베스트 후기",
    buyUrl: "https://link.coupang.com/a/g5rnjs9kLk",
    buyLabel: "구매처 보기"
  },
  {
    id: "03",
    cat: "러닝·운동",
    status: "draft",
    badge: "확인 필요",
    title: "03번 자리 — 02번과 같은 블로그 링크가 입력됨",
    reason: "02번과 동일한 URL · 해당 글에는 살로몬 액티브 스킨4 W 한 제품만 소개되어 있어 어떤 제품을 03번으로 할지 확인이 필요해요",
    note: "02번과 동일한 링크가 입력됨 — 확인 필요",
    art: "vest",
    blogUrl: "",
    blogLabel: "후기 글 연결 예정",
    buyUrl: "",
    buyLabel: "제휴 링크 연결 예정"
  },
  {
    id: "04",
    cat: "패션·잡화",
    status: "live",
    title: "레이벤 대디오 II (RB2016-601/31 · 59 사이즈)",
    reason: "캡모자와 착용핏은 만족, 운전·캠핑·나들이에 자주 씀 · 다만 러닝할 땐 무게감과 흘러내림이 아쉬움",
    note: "구매 당시 118,000원 + 수수료·배송비 8,800원 = 126,800원 (KREAM)",
    art: "sunglasses",
    blogUrl: "https://m.blog.naver.com/ss48650/224419255193",
    blogLabel: "대디오 후기",
    buyUrl: "https://naver.me/x4lpiLbS",
    buyLabel: "구매처 보기"
  },
  {
    id: "05",
    cat: "러닝·운동",
    status: "live",
    title: "rnrn 롱슬리브01 러닝 긴팔티 (스카이블루 S)",
    reason: "5km 슬로우런 후기 · 부드러운 원단에 엉덩이를 덮는 루즈핏, 워치홀·손가락 홀이 편함 · 일반 S보다 넉넉한 사이즈",
    note: "구매 당시 한 벌 49,700원 (네이버 온라인몰 · 남편 블랙 XL 함께 구매)",
    art: "longsleeve",
    blogUrl: "https://m.blog.naver.com/ss48650/224454317221",
    blogLabel: "롱슬리브 후기",
    buyUrl: "https://brandconnect.naver.com/affiliates/1010480394712256?channelProductNo=13826659815&ac=b_ed",
    buyLabel: "구매처 보기"
  },
  {
    id: "06",
    cat: "홈케어",
    status: "live",
    title: "JMW 볼륨온 무선 브러쉬 고데기",
    reason: "반년 사용 후기 · 빗기만 해도 큰 컬과 앞머리 손질이 쉽고 반나절 이상 유지 · 디테일한 마무리는 조금 어려움",
    note: "구매 당시 4만원대 (정확한 금액은 글에 미기재 · 반년 사용 후기)",
    art: "brush",
    blogUrl: "https://m.blog.naver.com/ss48650/224512354542",
    blogLabel: "반년 후기 보기",
    buyUrl: "https://brandconnect.naver.com/affiliates/1026710975255456?channelProductNo=11548816995&ac=b_ed",
    buyLabel: "구매처 보기"
  },
  {
    id: "07",
    cat: "패션·잡화",
    status: "live",
    title: "르메르 크루아상백 미디움 (소프트 그레인드 레더 블랙)",
    reason: "1년 넘게 실사용 후기 · 소가죽이라 스크래치 부담 없이 편하게 메고 캐주얼 옷에도 잘 어울림 · 수납은 넉넉치 않음",
    note: "2024년 12월 생일선물로 받음 (KREAM 구매 · 가격 미기재)",
    art: "bag",
    blogUrl: "https://m.blog.naver.com/ss48650/224412523344",
    blogLabel: "1년 사용 후기",
    buyUrl: "https://s.zigzag.kr/abr/Trkvkimjql",
    buyLabel: "구매처 보기"
  },
  {
    id: "08",
    cat: "리빙",
    status: "live",
    title: "데스커 1400폭 6단 멀티책상세트 + 시디즈 링고 의자 (DSDEA1402J)",
    reason: "초1 9개월 사용 후기 · 매립 조명·상판 콘센트·T자 배치까지 만족, 한샘·일룸 대비 70만원가량 저렴",
    note: "책상·의자 942,400원 + 책장 240,560원 → 라이브 행사가 총 1,069,393원 (2026.3.8 주문, 3.19 설치)",
    art: "desk",
    blogUrl: "https://m.blog.naver.com/ss48650/224520100268",
    blogLabel: "9개월 후기 보기",
    buyUrl: "https://brandconnect.naver.com/affiliates/1028821071882176?channelProductNo=9534547025&ac=b_ed",
    buyLabel: "구매처 보기"
  },
  {
    id: "09",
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
    id: "10",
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
  }
];
