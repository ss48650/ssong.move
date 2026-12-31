# ssong.move × 송매력 24/7 — 제휴샵

`ssong.move` 인스타그램과 네이버 블로그 **송매력, 소소한24/7**(`https://m.blog.naver.com/ss48650`)을 잇는 정적 제휴샵 페이지입니다.
GitHub Pages 무료 호스팅에서 그대로 열리도록 외부 이미지·앱 전용 링크 없이 만들었습니다.

## 배포 주소

- GitHub 저장소: `https://github.com/ss48650/ssong.move`
- GitHub Pages: `https://ss48650.github.io/ssong.move/`

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 페이지 한 장. 스타일, 인라인 SVG 아이콘·일러스트, 검색·필터·찜 기능 스크립트 |
| `items.js` | 아이템 데이터(`ITEMS` 배열). 상품 추가·수정은 여기만 고치면 됩니다 |
| `README.md` | 이 문서 |

## 아이템 추가·수정 방법

`sites/ssong-move/items.js`의 `ITEMS` 배열에 객체 하나를 추가합니다.

```js
{
  id: "05",                         // 화면 번호 (검색에도 사용)
  cat: "홈카페",                     // 홈카페 | 홈케어 | 러닝·운동 | 리빙 | 패션·잡화
  status: "live",                   // live = 연동됨, draft = 예시 자리
  title: "상품 이름",
  reason: "한 줄 후기 요약",
  note: "가격·참고 메모",
  art: "coffee",                    // coffee | massager | sneakers | tumbler | belt | vest | sunglasses | longsleeve | brush | bag | desk
  blogUrl: "https://m.blog.naver.com/ss48650/...",
  blogLabel: "후기 보기",
  buyUrl: "https://naver.me/...",   // 없으면 "" → 비활성 버튼
  buyLabel: "구매처 보기"
}
```

- `blogUrl`·`buyUrl`을 비워 두면 "연결 예정" 비활성 버튼으로 표시됩니다.
- 링크는 모두 새 탭(`target="_blank" rel="noopener noreferrer"`)으로 열립니다.
- 썸네일 일러스트는 `index.html` 안의 인라인 SVG 심볼(`#ill-coffee`, `#ill-massager`, `#ill-sneakers`, `#ill-tumbler`, `#ill-belt`, `#ill-vest`, `#ill-sunglasses`, `#ill-longsleeve`, `#ill-brush`, `#ill-bag`, `#ill-desk`)입니다. 새 그림이 필요하면 같은 `<defs>` 블록에 `<symbol id="ill-...">`을 추가하세요.

## 기능

- 번호(`01`, `02`)·키워드 검색
- 카테고리 필터: 전체 / 홈카페 / 홈케어 / 러닝·운동 / 리빙 / 패션·잡화
- 찜하기(`localStorage`, 키 `ssongmove:fav:<번호>`) 및 "찜한 것만 보기"
- 다크 모드(`prefers-color-scheme`) 자동 대응, 모바일 우선 반응형

## 디자인 톤

웜 스튜디오 그레이 `#F4F2EE` · 딥 에스프레소 `#1D1A18` · 번트 오렌지 `#C85535` · 네이버 그린 `#03A94D`
폰트는 Pretendard(jsDelivr CDN)를 불러오고, 실패하면 시스템 폰트로 자동 대체됩니다.

## 공정위 대가성 고지

이 링크를 통해 구매하시면 제휴 마케팅 활동의 일환으로 일정액의 수수료를 제공받을 수 있습니다. (가격·혜택은 변동될 수 있어요)

## 로컬 미리보기

```bash
cd sites/ssong-move
python3 -m http.server 8000
# 브라우저에서 http://localhost:8000 열기
```

## GitHub Pages 배포 메모

```bash
git add . && git commit -m "Launch ssong.move affiliate shop"
git push -u origin main
gh api -X POST repos/ss48650/ssong.move/pages \
  -f build_type=legacy -f "source[branch]=main" -f "source[path]=/"
```

Pages 빌드는 보통 15~60초 걸립니다. `https://ss48650.github.io/ssong.move/`가 200으로 응답하면 완료입니다.
