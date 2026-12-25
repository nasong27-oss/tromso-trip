/* =========================================================
   트롬쇠 여행 데이터 — 내용 수정은 이 파일만 고치면 됩니다.
   시간은 모두 현지(노르웨이, UTC+1) 기준.
   ========================================================= */
window.TRIP = {
  title: "Tromsø, 북극의 겨울",
  period: "2026. 12. 24 (목) – 2027. 1. 1 (금)",
  start: "2026-12-24T00:00:00+09:00",
  travelers: 3,
  heroImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Troms%C3%B8_Aurora,_Norway.jpg?width=2400",

  /* ---------- 마감·주의 일정 (홈 상단에 자동 정렬) ---------- */
  deadlines: [
    { at: "2026-12-16T12:00:00+09:00", title: "Airbnb 숙박비 결제 예정", tab: "stay1", dateOnly: true },
    { at: "2026-12-24T17:00:00+01:00", title: "Airbnb 무료 취소 마감", tab: "stay1" },
    { at: "2026-12-25T16:30:00+01:00", title: "오로라 투어 무료 취소 마감 (25시간 전)", tab: "aurora" },
    { at: "2026-12-25T17:30:00+01:00", title: "오로라 투어 eWaiver 전원 작성", tab: "aurora", urgent: true },
    { at: "2026-12-26T17:20:00+01:00", title: "오로라 투어 집합 · Scandic Ishavshotel 앞", tab: "aurora" },
    { at: "2026-12-28T22:00:00+01:00", title: "Lauklines 캐빈 도착 마감 (리셉션 연락)", tab: "stay2" },
    { at: "2026-12-30T17:00:00+01:00", title: "렌터카 반납 · 트롬쇠 공항", tab: "car" }
  ],

  /* ---------- 숙소 요약 (홈 카드) ---------- */
  stays: [
    { tab: "stay1", dates: "12/25 – 12/28", nights: 3, name: "Tromsø 시내에서 약간 떨어진 주택", area: "트롬쇠 시내 · Dramsvegen", label: "AIRBNB" },
    { tab: "stay2", dates: "12/28 – 12/30", nights: 2, name: "Lauklines Kystferie 캐빈", area: "Kvaløya 섬 해안", label: "CABIN" },
    { tab: "stay3", dates: "12/30 – 1/1", nights: 2, name: "MOXY Tromsø", area: "트롬쇠 공항 옆", label: "HOTEL" }
  ],

  /* ---------- 일정 사이 후보 박스 (after 날짜 다음에 표시) ---------- */
  options: [{"after": "2026-12-24", "title": "🎄 크리스마스 연휴 (12/25–27) · 식사 · 장보기", "tone": "warn", "items": ["12/25(금) · 26(토) 공휴일 + 27(일) — **마트 · 식당 대부분 휴무**, 먹을 곳 · 간식은 **미리 알아보고 준비**"], "folds": [{"title": "자세히 보기", "groups": [{"h": "12/25 – 12/27", "list": ["12/25에 여는 마트는 **[Coop Prix Myreng](map:Coop Prix Myreng Tromsø) (숙소에서 차 5분) · [Coop Prix Strandkanten](map:Coop Prix Strandkanten Nord Tromsø)** 두 곳뿐 (09–23) ✓ · **12/26(토)부터** 동네 Joker 마트(10–23)도 영업 · 큰 마트는 **12/28(월)**부터", "식당 · 관광지도 대부분 쉬거나 단축 영업 — 여는 곳은 [가이드 › 식당 · 카페 › 연휴에 문 여는 곳](#eat?연휴에 문 여는 곳)", "**12/25 도착일**: 체크인(**15시 확정** ✓)까지 갈 곳 · 먹을 곳이 적어요 — 점심 · 저녁 먹을 곳 **미리 알아보기** (예약 · 선결제가 필요한 곳이 많아요)", "**12/26**: 박싱데이라 다시 여는 식당이 많아요 (작년 기준) — 저녁 오로라 투어(17:30) 전 식사 시간 고려", "**사흘치 간식 · 아침거리 미리 준비** — 도착 직후엔 살 곳이 거의 없어요 · 주유소 편의점은 단축 영업일 수 있음 (확인 필요)", "마트 연휴 영업 정보: [가이드 › 첫날 먹을거리 · 연휴 마트](#info?연휴 마트) (2025년 기준)"]}]}]}, {"after": "end", "title": "🏠 숙소 호스트 추천 (Asbjørn)", "tone": "info", "items": ["첫 번째 숙소 호스트가 보내 준 트롬쇠 안내예요", "**오로라 · 자연**: [Sydspissen](map:Sydspissen Tromsø) · [Prestvannet](map:Prestvannet Tromsø) · [Ersfjordbotn](map:Ersfjordbotn Tromsø) · [Skulsvik](map:Skulsvik Tromsø)", "**문화**: [북극 대성당](map:Ishavskatedralen Tromsø) · [극지 박물관](map:Polar Museum Tromsø) · [Polaria](map:Polaria Tromsø)", "**버스 24번** 공항 ⇄ 숙소 ⇄ 시내 · 날씨가 빨리 바뀌니 **따뜻한 옷 여러 겹** · 성수기엔 식당 · 명소 **2~5일 전 예약**"], "folds": [{"title": "자세히 보기 · 호스트 안내 이미지", "img": {"src": "/assets/img/stay1-welcome.jpg", "alt": "호스트가 보낸 트롬쇠 안내 이미지 (버스 24번, 옷차림, 예약, 추천 장소, 약도)"}, "groups": [{"h": "오로라 · 자연", "list": ["**[Sydspissen](map:Sydspissen Tromsø)** — 트롬쇠 섬 남쪽 끝 바닷가 · 시내 불빛에서 벗어나 섬 안에서 오로라 보기 좋은 곳", "**[Prestvannet](map:Prestvannet Tromsø)** — 섬 언덕 위 호수 · 숙소에서 가까워 투어 없는 밤에 들르기 좋음", "**[Ersfjordbotn](map:Ersfjordbotn Tromsø)** — 서쪽 섬 Kvaløya의 피오르 끝 마을 · 12/28 해안 드라이브 경로", "**[Skulsvik](map:Skulsvik Tromsø)** — 위치 확인 필요"]}, {"h": "문화", "list": ["**[북극 대성당 (Ishavskatedralen)](map:Ishavskatedralen Tromsø)** — 다리 건너 삼각형 하얀 교회, 트롬쇠 대표 건물 · 12/27 시내 관광 후보", "**[극지 박물관 (Polar Museum)](map:Polar Museum Tromsø)** — 북극 탐험·사냥의 역사", "**[Polaria](map:Polaria Tromsø)** — 북극 수족관 겸 체험관 · 물범, 얼음 조각이 쓰러진 듯한 건물"]}]}]}, {"after": "end", "title": "🏙 시내 관광", "tone": "info", "items": ["**Fjellheisen 케이블카 + 북극 대성당** — 다리 건너 같은 동네라 묶어 가기 좋음", "💬 케이블카 낮엔 **12:00 ~ 14:00** (설산 · 블루아워) / **밤엔 시내권 최고의 야경 · 오로라 명소** — 정상 카페에서 몸 녹이며 기다리기", "실내 · 저녁 · 티켓 · 셔틀 · 연휴 운영은 아래 **자세히 보기**"], "folds": [{"title": "케이블카 · 대성당 자세히 보기 (낮 · 밤 · 셔틀 · 주차)", "groups": [{"h": "한눈에", "list": ["🎟 **시간대 지정 티켓** — 강풍 운휴가 잦아 **당일 하늘 · 운행 확인 후 예매** · 셔틀버스 포함 (Scandic Ishavshotel 출발 · **하산 막차 22:15**)", "날씨 궂은 날 실내: **Polar Museum** (약 1시간) · **Polaria** (1~2시간, 물범)", "저녁: **Mack Brewery · Ølhallen** · 항구 산책 (블루아워 사진)", "12/25·26 공휴일 · 12/27 일요일은 운영시간이 줄거나 휴무일 수 있어요 — 가기 전에 확인 (자세한 소개는 가이드 탭)"]}, {"h": "시간대 (12월 말 태양 고도)", "list": ["11:44 하루 중 가장 밝음 (약 -3°) — 11:30쯤 올라가도 충분", "12:00 약 -3.1° · 설산·피오르가 가장 선명", "13:00 약 -4.0° · 하늘이 짙은 파란색이 되는 블루아워 시작", "14:00 약 -6.2° · 박명 끝 — 이후엔 야경·오로라"]}, {"h": "이용 정보", "list": ["케이블카 매일 **09:00 ~ 00:00** 운행 · 정시 · 30분마다 출발 · 정상까지 약 4분 (해발 421m)", "정상 카페 Fjellstua **09:00 ~ 23:30** — 커피 · 와플 · 따뜻한 식사", "티켓은 **구매할 때 고른 시간대에만 유효** — 시간 변경은 booking@fjellheisen.no · 강풍이면 예고 없이 멈출 수 있어 **미리 사 두기보다 당일 하늘 보고 예매**", "연휴 운영 ✓ (2026 공식): 연휴 예외 공지 없이 **매일 곤돌라 09:00–00:00 · 정상 카페 09:00–23:30** — 12/25 · 12/31 · 1/1도 같아요 · 강풍 땐 예고 없이 멈출 수 있어요"]}, {"h": "밤 방문 (야경 · 오로라)", "list": ["시내에서 가장 쉽게 오로라를 기다릴 수 있는 곳 — 카페 안에서 몸 녹이다가 **오로라가 뜰 때만 밖으로**", "후보 날짜: **12/25 (금) · 12/27 (일) · 12/30 (수) 밤** 중 구름 적고 오로라 지수 좋은 날 — 12/26은 오로라 투어(17:30)라 제외", "12/30은 렌터카 반납(17:00) 후 — 셔틀 · 택시로 이동 (시내 ↔ 승강장 택시 약 10분 · 150~250 NOK)", "**12/31 자정** 새해 불꽃놀이 명소 — 인파가 많고 케이블카 운행이 **00:00에 끝나요** (하산 줄 주의) · 12/31은 시내버스도 21시 이후 없음 → 택시 예약", "💬 대략 22:15 이후까지 머물면 셔틀이 끊겨요 — 렌터카(12/25 · 12/27) 또는 택시로 복귀"]}, {"h": "주차 · 가는 법", "list": ["**셔틀버스 (티켓에 포함 · 예약 불필요)**: **Scandic Ishavshotel** (오로라 투어 집결지와 같은 곳) 출발 09:00 ~ 22:00 · 승강장 출발 09:15 ~ **22:15 막차**", "셔틀은 예약한 케이블카 시간 **최소 25분 전**에 타기 — 붐비면 다음 차를 기다려야 할 수 있어요", "렌터카: 공사 중이라 **승강장 앞 주차 불가** → 임시 무료 주차장 **Solstrandvegen 30** (도보 약 5분 · 표지판 따라)", "버스 26번 · 택시 약 10분 · 시내에서 걸어서 약 45분"]}, {"h": "주의사항", "list": ["정상은 시내보다 바람이 훨씬 세고 주변이 눈 · 빙판 — **방한복 · 장갑 · 모자 · 간이 아이젠**", "흐리거나 눈이 오면 전망이 없고 강풍 땐 운행이 멈출 수 있어요 — 당일 날씨 보고 결정", "북극 대성당: **12/31은 11:00–16:00 개방 · 18:00 예배** ✓ · 21:00 새해 콘서트는 **매진** ✓ · 12/24~26 · 1/1은 관람 휴무로 알려져 있어요 (확인 필요)"]}]}]}, {"after": "end", "title": "🚗 반나절 드라이브 (12/26 또는 12/27 추천)", "tone": "info", "items": ["숙소 → **Breivikeidet 페리 선착장** 왕복 · 편도 40~50분 (E8 → Fv91)", "선착장에서 건너편 **Lyngen 알프스** 전망 · 가는 길 Breivikeidet 계곡도 볼거리", "**12/27 추천** — 11시쯤 출발하면 14시 전후 복귀 (12/26은 저녁 오로라 투어까지 긴 하루)", "출발 전 도로 상황 확인 (vegvesen.no)"], "maps": [{"label": "숙소 → Breivikeidet 선착장 왕복", "stops": [{"name": "Dramsvegen 167 (숙소)", "at": "69.6715376,18.9654357"}, {"name": "Breivikeidet 페리 선착장", "at": "69.6699174,19.6500408"}, {"name": "Dramsvegen 167 (숙소)", "at": "69.6715376,18.9654357"}], "open": "https://www.google.com/maps/dir/Dramsvegen+167,+9010+Tromsø,+노르웨이/Breivikeidet+ferjekai,+Breivikeidveien,+9027+Ramfjordbotn,+노르웨이/Dramsvegen+167,+9010+Tromsø,+노르웨이/@69.6654682,18.6754026,9.6z/data=!4m20!4m19!1m5!1m1!1s0x45c4c442ec7852d3:0x9c383e720ebb8eb4!2m2!1d18.9654357!2d69.6715376!1m5!1m1!1s0x45c5207d619351b3:0x3d68ada88728004a!2m2!1d19.6500408!2d69.6699174!1m5!1m1!1s0x45c4c442ec7852d3:0x9c383e720ebb8eb4!2m2!1d18.9654357!2d69.6715376!3e0?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D", "openLabel": "구글맵에서 이 경로 열기"}]}, {"after": "end", "title": "🌌 투어 없는 맑은 밤 · 직접 오로라 보기", "tone": "info", "items": ["숙소별 스팟 · 길찾기 · 달빛 · 안전 · 휴대폰 촬영 → [오로라 보기 › 셀프 오로라 관측](#selfaurora)"]}, {"after": "2026-12-30", "title": "🥾 체크인 전 산책 · Nattmålsfjellet (297m)", "tone": "info", "items": ["12/30 **캐빈 체크아웃 → 렌터카 반납 사이** 반나절 코스 · Ersfjord 위 낮은 산 · 왕복 약 4km · 고도차 약 170m · 1.5~2시간", "정상에서 **Ersfjorden 피오르**와 Kvaløya 봉우리들이 360° 펼쳐져요", "**10:30 출발 → 12:30 하산** 권장 · 12/30 밝은 시간 약 09:45–13:40", "⚠️ **겨울엔 정비된 등산로가 아니에요** (안내 시즌 6~9월) — 날씨 · 눈 상태가 나쁘면 **과감히 생략**", "💬 여름엔 쉬움 · **겨울엔 눈 상태에 따라 보통** — 아이젠 필수 · 아래 유의사항 꼭 확인"], "maps": [{"label": "캐빈 → 들머리 → 공항 (렌터카 반납)", "stops": [{"name": "Lauklines Kystferie (캐빈)", "at": "69.6209136,18.285743"}, {"name": "Nattmålsfjellet 남쪽 들머리", "at": "69.670866,18.620501"}, {"name": "트롬쇠 공항 (Hertz 반납)", "at": "69.6812,18.9225"}], "open": "https://www.google.com/maps/dir/?api=1&origin=69.6209136,18.285743&destination=Troms%C3%B8+Airport&waypoints=69.670866,18.620501&travelmode=driving", "openLabel": "구글맵에서 이 경로 열기"}, {"label": "Nattmålsfjellet", "q": "Nattmålsfjellet, Kvaløya", "open": "https://maps.google.com/?cid=15946579501346388246"}], "folds": [{"title": "자세히 보기 · 유의사항", "groups": [{"h": "추천 일정", "list": ["10:00 캐빈 체크아웃 → 남쪽 들머리까지 차로 약 20분", "10:30 출발 → 11:15쯤 정상 · 사진 · 휴식", "**12:30까지 하산** → Ersfjordbotn 카페 **Bryggejentene** (Ersfjordbotn 유일한 카페 · **2024년엔 연말~1월 휴무** — 12/30 영업 꼭 확인)", "시내로 약 30분 → 점심 · 장보기 · 충전 → **17:00 렌터카 반납** (시내 ↔ 공항 약 10분)"]}, {"h": "출발 지점", "list": ["**① 남쪽 · Fv862 도로변** (69.670866, 18.620501) — 정상까지 가장 짧음 · 추천", "**② 북쪽 · Ersfjordbotn 축구장 (Blåmann idrettspark)** (69.696659, 18.630710) — 조금 길지만 카페와 가까움", "겨울엔 주차장이 눈에 덮여 **갓길뿐일 수 있음** — 제설차 · 버스 통행을 막지 않는 곳에, ①이 어려우면 ②로"]}, {"h": "안전 · 장비", "list": ["**간이 아이젠 필수** (스노슈즈 있으면 더 좋음) — 겨울 후기: \"일부 구간은 꽤 힘들다, 아이젠은 꼭\"", "**헤드랜턴 1인 1개** · 방수 장갑 + 여벌 장갑 · 모자 · 넥워머 — 정상은 바람이 훨씬 셈", "당일 아침 **varsom.no 눈사태 예보**(Tromsø 지역) 확인 — 경고 단계가 높으면 생략", "**13:30엔 어디에 있든 하산 시작** — 14시 이후 빠르게 어두워져요", "발자국 길이 여러 갈래일 수 있어요 — **오프라인 지도**(구글맵 다운로드)로 위치 확인하며 이동", "눈보라 · 시야 불량 · 일행 중 한 명이라도 힘들면 **중간에서 돌아오기**", "화장실 · 매점 없음 — 따뜻한 음료 · 간식 챙기기", "추위에 휴대폰 배터리가 빨리 닳음 — 보조배터리 · 긴급 전화 **112 경찰 / 113 응급**"]}, {"h": "차 · 짐", "list": ["체크아웃 후라 **캐리어가 차에** — 밖에서 안 보이게 트렁크에, 여권 · 지갑은 몸에", "전기차는 추위에 주행거리가 줄어요 — 반납 전 충전 조건(렌터카 탭) 확인하고 시내에서 충전"]}]}]}, {"after": "end", "title": "🚶 가벼운 산책 · Prestvannet 호수", "tone": "info", "items": ["섬 언덕 위 호수 한 바퀴 **1.7km** · 낮 산책 · 맑은 밤 가벼운 오로라 → [코스 · 주차 · 주의사항](#selfaurora?Prestvannet)"], "maps": [], "folds": []}],

  /* ---------- 일자별 일정 ---------- */
  days: [
    { date: "2026-12-24", tag: "출국", tone: "blue", items: [
      { text: "한국 출발 · 트롬쇠로 이동" }
    ], folds: [{"title": "✈️ 항공일정 (나승민) · Finnair", "warn": "**헬싱키 환승 1시간 30분** — 솅겐 입국심사까지 거쳐야 해서 빠듯해요. 내리면 바로 환승(Transfer) 안내를 따라 이동", "groups": [{"h": "출국 · 12/24 – 12/25 · 총 18시간 40분", "list": ["**AY042** 인천(ICN, T1) → 헬싱키(HEL) · 12/24(목) **23:00** → 12/25(금) **05:40** (13시간 40분)", "헬싱키 환승 **1시간 30분** (솅겐 입국심사)", "**AY541** 헬싱키(HEL) → 트롬쇠(TOS) · 12/25(금) **07:10** → **09:40** (3시간 30분)", "💬 로바니에미(핀란드) **기술 착륙 45분** 포함 — 08:40 착륙 · 09:25 출발 (같은 비행기, 보통 기내 대기)"]}, {"h": "귀국 · 1/1 – 1/2 · 총 18시간 0분", "list": ["**AY542** 트롬쇠(TOS) → 헬싱키(HEL) · 1/1(금) **10:25** → **14:40** (3시간 15분)", "💬 로바니에미(핀란드) **기술 착륙 45분** 포함 — 12:30 착륙 · 13:15 출발 (같은 비행기, 보통 기내 대기)", "헬싱키 환승 2시간 55분 (솅겐 출국심사)", "**AY041** 헬싱키(HEL) → 인천(ICN, T1) · 1/1(금) **17:35** → 1/2(토) **12:25** (11시간 50분)"]}]}, {"title": "✈️ 항공일정 (Gregory J. Kim) · 시카고 출발", "warn": "트롬쇠 도착 **12/25 11:20** — 렌터카 픽업(10:00) 뒤라 **공항에서 합류** · 귀국은 1/1 **12:15** 출발로 다른 일행(10:25)보다 늦어요", "groups": [{"h": "출국 · 12/24 – 12/25 · 총 9시간 50분", "list": ["시카고 오헤어(**ORD**) → 트롬쇠(**TOS**) · 12/24(목) **18:30** (시카고 시간) → 12/25(금) **11:20** (트롬쇠 시간)", "💬 항공사 · 편명 · 경유지는 캡처에 없음 — 예약 내역에서 확인"]}, {"h": "귀국 · 1/1 · 총 12시간 5분", "list": ["트롬쇠(**TOS**) → 시카고 오헤어(**ORD**) · 1/1(금) **12:15** → **17:20** (시카고 시간)", "💬 시카고는 트롬쇠보다 **7시간 늦어요** — 총 소요는 시차를 반영한 시간"]}, {"h": "예약", "list": ["여정 번호 **73505560239852**"]}]}]},
    { date: "2026-12-25", tag: "도착", tone: "blue", items: [
      { time: "09:40", text: "나승민 트롬쇠 도착 (AY541) → **도착 면세점**에서 술 · 스낵 구입" },
      { time: "~11:00", text: "Hertz **렌터카 먼저 수령** (Peugeot e-3008 전기차) — 예약 10:00 기준 **1시간만 홀드 → 11:00 전 수령 필수** · 공항 **P5**에 주차 후 대기", tab: "car" },
      { time: "11:20", text: "Gregory J. Kim 도착 → **유인 데스크에서 추가운전자 등록** (키오스크 등록 불가 · 1인 1일 40 NOK)", tab: "car" },
      { text: "식사 · 짧은 드라이브" },
      { time: "15:00", text: "**Airbnb 셀프 체크인** (열쇠 보관함) · Dramsvegen 167 · **15:00 조기 체크인 확정** ✓", tab: "stay1" }
    ], folds: [{"title": "🎄 12/25 하루 운영 정보 총정리 (12/24 최종 점검)", "warn": "**12/25엔 마트 대부분 · 주류점 휴무** — 장보기는 **Coop Prix Myreng · Strandkanten (09–23)** 두 곳만 · 술은 **공항 도착 면세점**에서 (12/25–27 마트 술 판매 금지)", "groups": [{"h": "✈️ 공항 도착 면세점 (가장 중요)", "list": ["트롬쇠 공항 면세점은 **항공편이 있는 시간엔 영업** · 도착 쪽에도 술 · 음료 · 초콜릿 · 스낵 판매 ([Avinor 공식 안내](https://www.avinor.no/en/airport/tromso/shopping-and-food/tax-free/))", "12/25~27은 마트 맥주 판매 · 주류점(Vinmonopolet) 모두 불가 → **와인 · 맥주 · 간식은 도착 때 수하물 찾는 곳 옆 면세점에서**", "💬 헬싱키에서 오는 AY541(해외 출발)은 도착 면세점 이용 가능 · 노르웨이 국내선으로 갈아타고 오면(예: 오슬로 경유) 트롬쇠 도착 면세점은 이용 못 해요", "💬 1인 면세 한도 (노르웨이 세관 기준): 술은 '독주 1L + 와인 1.5L + 맥주 2L' 또는 '와인 3L + 맥주 2L' 또는 '맥주 5L' 중 하나 · 와인 · 맥주 18세 / 독주 20세 이상"]}, {"h": "🚗 Hertz 픽업 (확정)", "list": ["**12/25 정상 영업 ✓** — 유인 데스크 + 키오스크 모두 운영 (지점 전화 확인) · 항공편 **Finnair AY0541 등록 완료 ✓**", "차량 홀드 **1시간** — 예약 10:00 → **11:00 전까지 수령 필수**", "확정 동선: **09:40 나승민 도착 → 도착 면세점(주류 · 스낵) → 11:00 전 Hertz 먼저 수령 → 공항 P5 주차 후 대기 → 11:20 Gregory J. Kim 도착 → 유인 데스크에서 추가운전자 등록**", "추가운전자는 **키오스크 등록 불가** · 1인 1일 **40 NOK** (지점 전화 안내 · 공식 요금표에선 금액 확인 못 함) · 자세히: [렌터카 탭](#car?영업소 운영시간)"]}, {"h": "🛒 마트 · 주류", "list": ["**문 여는 마트 ✓**: [Coop Prix Myreng](map:Coop Prix Myreng Tromsø) (Myrengvegen 65 · 숙소에서 차 5분) · [Coop Prix Strandkanten](map:Coop Prix Strandkanten Nord Tromsø) (Hjalmar Johansens gate 27 · 시내 남쪽 해안) — 둘 다 **09:00–23:00** · 식재료 · 과일 · 우유 · 빵 · 생수 OK (술은 판매 금지)", "🅿️ 주차 (피클 · 구글맵 사진 기준): **Myreng**은 주택가 상가 1층이라 **매장 입구 바로 앞**에 차 댈 곳이 있어 편함 · **Strandkanten**은 신축 아파트 1층 상가라 도로변이나 근처 유료 주차장 ([Himmel og Hav APCOA](map:Himmel og Hav parkering Tromsø) · [Strandvegen 2-4](map:Strandvegen 2 parkering Tromsø)) — 무료 여부는 공식 표기 없음 → 매장 앞 **P 표지판 · EasyPark 구역 번호** 확인", "**휴무 ✓**: Extra (Workinnmarka · Tromsdalen · Kroken · Storelva · Hamna · Håpet) · EUROSPAR · KIWI · Joker (Dramsveien · Storgatbakken) · Jekta · Nerstranda 쇼핑몰 · Vinmonopolet · 동네 Joker는 **12/26(토) 10시부터** 영업"]}, {"h": "🏪 그날 살 수 있는 곳", "list": ["**[Circle K Breivika](map:Circle K Breivika Tromsø)** (Terminalgata 24 · 숙소에서 차 4~5분 · 공항 가는 길) · **[Circle K Fr. Nansens plass](map:Circle K Fridtjof Nansens plass Tromsø)** (시내) — 연중 24시간 주유소 편의점 (피클: circlek.no 기준)", "생수 · 음료 · 우유 · 빵 · 핫도그 · 간단한 간식 정도 (요리할 식재료는 거의 없음) · 노르웨이 법상 작은 주유소 매장은 공휴일에도 영업 가능", "💬 시내 7-Eleven ([Strandgata 31](map:7-Eleven Strandgata 31 Tromsø) · [Stortorget 4](map:7-Eleven Stortorget Tromsø))도 공휴일 영업 가능한 소형 매장이지만 12/25 단축 여부 공지 없음 → Circle K가 더 확실"]}, {"h": "🍽️ 식당", "list": ["**2026 공식 영업 ✓**: 정상 카페 [Fjellstua](map:Fjellstua Fjellheisen Tromsø) 09–23:30 · [Hard Rock Cafe](map:Hard Rock Cafe Tromsø) 14–21 · [Mathallen](map:Mathallen Tromsø) 15–21 · [Pincho Nation](map:Pincho Nation Tromsø) 15–23 · [Bjørk](map:Bjørk restaurant Tromsø) 15–21", "**매진 · 휴무 ✓**: [Clarion The Edge](map) 뷔페 매진 · Sumo Vervet · Skirri · Dragøy · RUDA · HAV · Egon Jekta · Smak · Fiskekompaniet 휴무", "**작년 기준 (2026 공지 미확인 · 당일 단축 여부 구글맵 확인)**: [Full Steam](map) 11–22 · [Yonas](map) 11–22 · [Pastafabrikken](map) 14–21 · [Bread & Wine](map) 15–22 · [Casa Inferno](map) 16–22 · [McDonald's](map:McDonald's Storgata 70 Tromsø) (Storgata 70) · [Burger King Storgata](map:Burger King Storgata Tromsø) · [BurgerMan](map:BurgerMan Storgata 22 Tromsø) (Storgata 22) · [Kaffebønna](map:Kaffebønna Stortorget Tromsø) (Stortorget)", "💬 공항 옆 [Burger King Langnes](map:Burger King Langnes Tromsø)는 주차 · 드라이브스루 가능 — 12/25 영업은 현장 · 구글맵 확인 (피클 정리) · Egon Jekta는 휴무 ✓", "지도 · 링크는 [식당 › 연휴에 문 여는 곳](#eat?연휴에 문 여는 곳)"]}, {"h": "🚡 관광 · 교통", "list": ["[Fjellheisen 케이블카](map:Fjellheisen Tromsø) **09:00–00:00** ✓ · 셔틀 시내([Scandic Ishavshotel](map:Scandic Ishavshotel Tromsø)) 09–22시 / 승강장 09:15–22:15 · 자세히: [일정 › 케이블카](#home?케이블카)", "[Polaria](map:Polaria Tromsø) (북극 수족관) **12/25 정상 영업 10:00–17:00** ✓ ([공식](https://polaria.no/en/): 연휴 매일 10–17 · 12/24만 10–16)", "[북극 대학 박물관](map:Arctic University Museum of Norway Tromsø) **12/25 · 1/1 휴무** ✓ ([Visit Tromsø](https://visittromso.no/arctic-university-museum-norway))", "[북극 대성당](map:Ishavskatedralen Tromsø): 12/25 **11:00 예배** · 관람 개방은 공식 페이지끼리 달라요 — [노르웨이어판](https://ishavskatedralen.no/besok/apningstider/)은 **13–15 개방**, [영어판](https://ishavskatedralen.no/en/besok/apningstider-3/)은 '예배 외 휴관' → **현장 확인** · 12/24는 예배(12 · 14 · 16시)만 · 12/26–27 · 12/29–30 11–17 · 12/28 13–17", "[Jekta](map:Jekta Storsenter Tromsø) · [Nerstranda](map:Nerstranda Tromsø) 쇼핑몰 휴무"]}, {"h": "🌤️ 12/25 날씨 (12/24 Apple 날씨 기준)", "list": ["오전 ~ 오후 초반: **-5 ~ 0°C** · 구름 많음 · 강수 없음", "15시 이후: **1 ~ 3°C** · 약한 눈발 가능 (26–34%) · 바람 약함 (8–16 km/h)", "💬 하루 전 예보 스냅샷 — 최신 예보는 상단 날씨 · [오로라 탭](#aurora)에서 30분마다 갱신"]}]}], maps: [{ label: "숙소 위치", q: "Dramsvegen 167, 9010 Tromsø", open: "https://maps.app.goo.gl/sdqMFhLAw8rqRB2V6?g_st=ic" }]},
    { date: "2026-12-26", tag: "오로라", tone: "violet", items: [
      { text: "낮 자유 시간 — 아래 **트롬쇠 섬에서 할 만한 것들** 참고 (시내 관광 · 드라이브 · 산책)" },
      { time: "17:20", text: "**Scandic Ishavshotel 앞 집합** (5~10분 전 밖에서 대기)", tab: "aurora" },
      { time: "17:30", text: "**Wandering Owl · Adults Only Aurora Hunt** (약 6시간)", tab: "aurora" }
    ], maps: [{ label: "오로라 투어 집결지", q: "Scandic Ishavshotel, Fredrik Langes gate 2, Tromsø" }]},
    { date: "2026-12-27", tag: "휴식", tone: "green", items: [
      { text: "야간 투어 후 늦은 오전까지 휴식" },
      { text: "오후 자유 시간 — 아래 **트롬쇠 섬에서 할 만한 것들** 참고" }
    ]},
    { date: "2026-12-28", tag: "이동", tone: "amber", items: [
      { time: "11:00", text: "Airbnb 체크아웃" },
      { text:  "☀️ 밝은 시간 약 09:30–14:00 · 경치를 보려면 **10시 전후 출발** (체크아웃을 앞당기는 것도 방법)" },
      { text: "Kvaløya 해안 드라이브" },
      { text: "⚠️ **Grøtfjord–Tromvik 구간은 눈사태 통제가 잦아요** → 당일 아침 vegvesen.no 확인, 통제 · 악천후면 **Ersfjordbotn까지만** (아래 조심할 점)" },
      {"text": "🛒 체크인 전 시내에서 **장보기** — 캐빈 주변에 식당·카페 없음"},
      { time: "15:00", text: "**Lauklines Kystferie 캐빈 체크인** · 22시 전 도착 필수", tab: "stay2" }
    ], maps: [{ label: "해안 드라이브 · 숙소 → 캐빈",
      stops: [
        { name: "Dramsvegen 167 (숙소)", at: "69.6715376,18.9654358" },
        { name: "Ersfjordbotn", at: "69.6942065,18.6203726" },
        { name: "Grøtfjorden", at: "69.7774907,18.5398493" },
        { name: "Tromtindvegen 327", at: "69.7795494,18.3999063" },
        { name: "Lauklines Kystferie", at: "69.6209136,18.285743" }
      ],
      open: "https://www.google.com/maps/dir/Dramsvegen+167,+9010+Troms%C3%B8/Ersfjordbotn,+9107/Gr%C3%B8tfjorden,+9107/Tromtindvegen+327,+9107+Kval%C3%B8ya/Lauklines+Kystferie,+Vasstrandvegen+578,+9108+Kval%C3%B8ya/@69.6991271,17.9736168,9z/data=!3m1!4b1!4m32!4m31!1m5!1m1!1s0x45c4c442ec7852d3:0x97da1429c9fc70d9!2m2!1d18.9654358!2d69.6715376!1m5!1m1!1s0x45c4b888660da56d:0xd7a32a72843fe1f8!2m2!1d18.6203726!2d69.6942065!1m5!1m1!1s0x45c4be93c6cee039:0xa5860d119593876b!2m2!1d18.5398493!2d69.7774907!1m5!1m1!1s0x45c4bc6602e95183:0x8ee28103c4e1e14f!2m2!1d18.3999063!2d69.7795494!1m5!1m1!1s0x45c4b126d44ac6c9:0xeced82e449daa8c2!2m2!1d18.285743!2d69.6209136!3e0",
      openLabel: "구글맵에서 이 경로 열기" }], folds: [{"title": "🚗 겨울 해안도로 · 조심할 점", "warn": "**Grøtfjord – Tromvik 구간(Fv7768)은 눈사태 통제가 잦아요** — 당일 아침 vegvesen.no 확인, 통제 중이거나 강풍 · 폭설 예보면 **Ersfjordbotn까지만** 갔다가 캐빈으로", "groups": [{"h": "어느 구간 · 어떻게 막히나", "list": ["📷 실제 겨울 도로 사진 · 주행 요령: [가이드 › 겨울 도로 실제 모습](#info?겨울 도로 실제 모습)", "Grøtfjord → Tromvik 도로는 **Tromvik으로 가는 유일한 길** · 피오르 옆은 눈사태 위험이 큰 구간", "눈사태 방지 장치 10기로 위험할 때마다 작은 눈사태를 일부러 일으켜요 — 그동안 **30~35분 통제** 후 다시 열림", "폭풍 · 폭설 때는 **몇 시간~하루 이상** 막히기도 해요 (드묾)", "Ersfjordbotn까지 · Nattmålsfjellet 들머리 쪽은 해당 없음"]}, {"h": "출발 전 확인", "list": ["**vegvesen.no → Trafikkmeldinger 지도**에서 Fv7768 · 캐빈 가는 길(Kattfjordeidet · Vasstrand) 통제 여부 — 전화 **175**", "**yr.no 날씨 · varsom.no 경보** — 노랑 이상 강풍 · 폭설 경보면 해안 드라이브 생략", "전기차 배터리 넉넉히 (추위 · 오르막에 빨리 줄어요) · 캐빈 가기 전 시내에서 충전"]}, {"h": "운전할 때", "list": ["**가파른 오르막 · 내리막** — 빙판 오르막에선 멈추지 않게 미리 속도 유지, 내리막은 저단 · 천천히 (트레일러가 미끄러져 도로를 벗어난 사고가 있었던 구간)", "앞차와 **간격 넉넉히** · 급제동 · 급핸들 금지 — 겨울 타이어여도 빙판에선 제동거리가 몇 배", "길이 좁고 갓길이 거의 없어요 — 사진은 **정식 주차 공간**에서만, 도로에 세우지 않기", "대형 차 · 제설차가 오면 넓은 곳에서 먼저 비켜주기", "14시 이후엔 어두워요 — 순록 · 무스가 도로에 자주 나와요, 상향등 활용", "통제 구간에서 신호 · 차단기가 내려와 있으면 **절대 진입 금지** — 기다리면 다시 열림"]}, {"h": "만약을 대비해", "list": ["차에 **방한복 · 장갑 · 물 · 간식 · 보조배터리** — 통제 때 차 안에서 기다릴 수 있게", "막히면 무리하지 말고 되돌아가기 — 캐빈 체크인은 22시까지라 여유 있어요", "긴급: **112 경찰 / 113 응급** · 도로 정보 **175**"]}]}]},
    { date: "2026-12-29", tag: "드라이브", tone: "amber", items: [
      { text: "**Sommarøy 드라이브** — 하얀 모래 해변과 Sommarøy 대교" },
      { text:  "☀️ 밝은 시간 약 09:30–14:00 · 밝을 때 경치를 보려면 **10시 전후 출발**" }
    ], maps: [{ label: "캐빈 → Sommarøy",
      stops: [
        { name: "Lauklines Kystferie", at: "69.6209136,18.285743" },
        { name: "Sommarøy", at: "Sommarøy, 9110 Norway" }
      ],
      open: "https://www.google.com/maps/dir/?api=1&origin=Lauklines+Kystferie,+Vasstrandvegen+578,+9108+Kval%C3%B8ya&destination=Sommar%C3%B8y,+9110&travelmode=driving",
      openLabel: "구글맵에서 이 경로 열기" }]},
    { date: "2026-12-30", tag: "이동", tone: "amber", items: [
      { time: "10:00", text: "캐빈 체크아웃 (보증금 가승인 해제 확인)" },
      { text: "🥾 (선택) 반납 전 **Nattmålsfjellet 산책** — 아래 박스 · 날씨 좋을 때만" },
      { time: "17:00", text: "**렌터카 반납** · 트롬쇠 공항", tab: "car" },
      { text: "**MOXY Tromsø 체크인** — 공항 바로 옆이라 반납 후 이동이 편해요", tab: "stay3" }
    ], maps: [{ label: "MOXY Tromsø", q: "Moxy Tromso, Huldervegen 2, 9016 Tromsø" }]},
    { date: "2026-12-31", tag: "연말", tone: "rose", items: [
      { text: "호텔 중심으로 휴식 · 연말 마무리" },
      { text: "Arctic Cathedral 새해 콘서트(21:00)는 **매진** · 저녁은 [식당 › 12/31 문 여는 곳](#eat?연휴에 문 여는 곳) · 자정 불꽃놀이 · 21시 이후 시내버스 없음 → 택시 예약" }
    ], quote: "트롬쇠의 12/31 밤은 보통 대형 거리축제보다는 조용한 식사 + 교회/성당 음악회 + 자정 전후 불꽃놀이 감상 중심으로 보내는 편입니다. 특히 Arctic Cathedral의 새해 전야 오르간 콘서트가 유명합니다. — Perplexity" },
    { date: "2027-01-01", tag: "귀국", tone: "blue", items: [
      { time: "08:00", text: "MOXY 체크아웃 · **8시 전후 공항으로 이동** (도보 1.6km · 눈길 + 캐리어라 택시 · 공항버스 추천)", tab: "stay3" },
      { time: "10:25", text: "트롬쇠 출발 · 귀국" }
    ]}
  ],

  /* ---------- 짐 챙기기 (체크리스트 아래) ---------- */
  packing: [
    { h: "방한", items: [
      { id: "pk-boots", text: "**방한화** (미끄럼 방지 밑창) + **간이 아이젠** — 다져진 눈 · 빙판이 많아요" },
      { id: "pk-layer", text: "울 · 기능성 **내복**, 플리스 같은 중간 옷, 바람 막는 겉옷" },
      { id: "pk-acc", text: "장갑 (얇은 속장갑 + 두꺼운 장갑) · 털모자 · 넥워머 · 두꺼운 양말" },
      { id: "pk-heat", text: "핫팩 · 립밤 · 보습제 (춥고 건조)" }
    ]},
    { h: "오로라 · 밤", items: [
      { id: "pk-lamp", text: "**헤드랜턴 · 손전등** — 산책로 · 캐빈 주변 대부분 조명 없음" },
      { id: "pk-batt", text: "**보조배터리** · 충전 케이블 — 추위에 휴대폰 배터리가 빨리 닳아요" },
      { id: "pk-tripod", text: "직접 찍을 땐 휴대폰 삼각대 (투어는 삼각대 제공)" }
    ]},
    { h: "숙소 · 생활", items: [
      { id: "pk-toilet", text: "**샴푸 · 바디워시** — 12/28–30 캐빈은 손비누만 있어요" },
      { id: "pk-snack", text: "도착 직후 먹을 **간식 · 아침거리** — 12/25–27 공휴일 · 일요일이라 마트 대부분 휴무" },
      { id: "pk-plug", text: "콘센트는 한국과 같은 모양 (C · F형 · 230V) — **어댑터 없어도 돼요**" }
    ]}
  ],

  /* ---------- 출발 전 체크리스트 ---------- */
  checklist: [
    { id: "ewaiver", text: "오로라 투어 eWaiver 3명 모두 작성 (12/25 17:30까지)", link: "https://forms.office.com/r/Xrt2DEEeBF" },
    { id: "idp", text: "국제운전면허증 · 국내 면허증 · 여권 · 본인 명의 신용카드 (렌터카)" },
    { id: "flight", text: "Hertz 예약에 항공편명 입력 — **완료 ✓** (Finnair AY0541)" },
    { id: "hertz1225", text: "Hertz 12/25 픽업 확인 — **완료 ✓** (12/18 전화 · 정상 영업 · 11:00 전 수령)" },
    { id: "taxi11", text: "**1/1 아침 MOXY → 공항 이동 방법 정하기** (8시 전후 출발 · 택시 예약 또는 공항버스 시간 확인)" },
    { id: "earlycheckin", text: "Airbnb 15:00 조기 체크인 — **확정 ✓** (12/18)" },
    { id: "deposit", text: "Lauklines 보증용 신용카드 (Visa / Mastercard)" },
    { id: "insurance", text: "여행자 보험 가입" },
    { id: "moxy", text: "MOXY 각자 개별 예약 확인" }
  ],

  /* ---------- 비용 (엑셀 「비용 정리」) ---------- */
  cost: {
    items: [
      { name: "12/25–28 숙소", sub: "Airbnb", krw: 2237654, nok: null, status: "due", due: "12/16", tab: "stay1" },
      { name: "12/28–30 숙소", sub: "Lauklines", krw: 1038413, nok: 7438, status: "paid", tab: "stay2" },
      { name: "오로라 투어", sub: "Wandering Owl", krw: 1026127, nok: 7350, status: "paid", tab: "aurora" },
      { name: "렌터카", sub: "Hertz", krw: 1229677, nok: 8808.75, status: "onsite", tab: "car" },
      { name: "12/30–1/1 숙소", sub: "MOXY", krw: null, nok: null, status: "self", tab: "stay3" }
    ]
  },

  /* ---------- 실 지출 (정산용) — 편집 모드에서 승인내역 붙여넣기 · 캡쳐로 추가 ---------- */
  spend: { rate: null, entries: [] },

  /* ---------- 숙소 1 ---------- */
  stay1: {
    eyebrow: "STAY 01 · 12/25 – 12/28 · 3박",
    title: "Tromsø 시내에서 약간 떨어진 주택",
    original: "Moderne leilighet med fin utsikt og bilparkering",
    facts: [
      { k: "체크인", v: "12/25 (금) 15:00", s: "셀프 체크인 · 열쇠 보관함 · 조기 체크인 확정 ✓ (원래 17:00)" },
      { k: "체크아웃", v: "12/28 (월) 11:00", s: "3박" },
      { k: "예약 코드", v: "HMH3CT2TN2", copy: true },
      { k: "총 비용", v: "₩2,237,654", s: "1인 ₩745,885 · 12/16 결제 예정" }
    ],
    address: "Dramsvegen 167 Leilighet, 9010 Tromsø, 노르웨이",
    mapQ: "Dramsvegen 167, 9010 Tromsø",
    mapOpen: "https://maps.app.goo.gl/sdqMFhLAw8rqRB2V6?g_st=ic",
    warn: { title: "호스트 확인 (11/25 · 12/18)", tone: "info", items: [
        "수건 · 비누 · 휴지 · 차 · 커피 등 **기본 물품 모두 있음** — 숙소 페이지에 잘못 적혀 있었다고 호스트가 확인",
        "체크인 **15:00 확정** ✓ (12/18 호스트 컨펌 · 원래 17:00) — 아래는 11/25 첫 요청 때 받은 답장",
        "💬 **Asbjørn 답장 (원문)** — Hei, det skal vi prøve å få til! Vi kan avtale mer når det nærmer seg, da vi vet flere detaljer om når leiligheten blir klargjort for dere.",
        "💬 **번역** — 안녕하세요, 그렇게 되도록 해 볼게요! 날짜가 가까워져서 숙소를 언제 준비해 둘 수 있을지 더 자세히 알게 되면 그때 다시 이야기해요."
    ]},
    sections: [
      { h: "숙소 구성", list: [
        "임대 호실 전체 — 단층 · 계단 없음 · 전용 출입구",
        "침실 2 · 침대 2 · 욕실 2",
        "게스트 3명 (최대 4명)",
        "건물 아래 전용 공간 **무료 주차**"
      ]},
      {"h": "위치 · 이동", "list": ["**공항** 차 약 7분 (5km) · **시내 중심** 차 약 8분 (3km) · 걸어서 약 37분", "버스: 공항 ⇄ 숙소 ⇄ 시내 **24번** → **Greholtvegen** 정류장 하차 (숙소에서 50m · 호스트 안내)", "💬 시내행은 [Bjørnstrand](map:Bjørnstrand bus stop Tromsø) 정류장(도보 약 8분) **42번**도 있어요 — 시내 Bankgata까지 약 7분 (피클 정보)", "숙소 앞 **무료 주차** · 숙소에 전기차 충전기는 없음 → 근처 급속충전은 아래 · [가이드 › 전기차 충전](#info?전기차 충전)"]},
      {"h": "마트 · 편의점", "list": ["💬 영업시간은 평소 기준 (피클 정보) — 12/25 · 26 · 27은 위 연휴 안내 우선"], "groups": [{"h": "걸어서", "list": ["**[Joker Dramsveien](map:Joker Dramsveien Tromsø)** — 걸어서 2분 · **일요일에도 영업**하는 동네 마트 · 평일 07:30–23 · 주말 10–23", "💬 연휴 ✓: **12/25 휴무** → 이날은 아래 **Coop Prix Myreng** (차 5분 · 09–23) · 12/26–27 10–23 · 12/28 07:30–23"]}, {"h": "차로 3~4분", "list": ["**[EUROSPAR Kræmer](map:Eurospar Kræmer Tromsø)** — 차 3~4분 · 품목 많은 큰 슈퍼 · 월–토 07–23 · **일요일 휴무** · 연휴 ✓: 12/25–27 휴무 · 12/28부터 07–23", "**[KIWI Stakkevollvegen](map:Kiwi Stakkevollvegen 11 Tromsø)** — 차 4분 · 할인 마트 · 월–토 07–23 · 일요일 휴무 · 연휴 ✓: 12/25–27 휴무 · 12/28부터 07–23", "**[Circle K Breivika](map:Circle K Breivika Tromsø)** — 차 4분 · 주유소 편의점 · 평소 24시간 (연휴 시간은 따로 확인)"]}, {"h": "12/25 · 공휴일에도 여는 곳", "list": ["**'+MY+'** (Myrengvegen 65) — 차 약 5분 · **매일 · 공휴일 포함** 영업 · 12/25 · 12/31 · 1/1 **09:00–23:00** ✓ · 평소 평일 07–23 · 주말 09–23 · 크리스마스이브 09–16", "🅿️ 주차 (피클 · 구글맵 사진 기준): **Myreng**은 주택가 상가 1층이라 **매장 입구 바로 앞**에 차 댈 곳이 있어 편함 · **Strandkanten**은 신축 아파트 1층 상가라 도로변이나 근처 유료 주차장 ([Himmel og Hav APCOA](map:Himmel og Hav parkering Tromsø) · [Strandvegen 2-4](map:Strandvegen 2 parkering Tromsø)) — 무료 여부는 공식 표기 없음 → 매장 앞 **P 표지판 · EasyPark 구역 번호** 확인"]}]},
      {"h": "근처 식당 · 카페", "list": ["숙소 바로 앞은 주택가 — 언덕 아래 **Kræmer Brygge**(차 3~4분) 나 **Vervet**(차 5~6분)로"], "groups": [{"h": "Kræmer Brygge · Stakkevollvegen 39", "list": ["[Halvors Bæste](map:Halvors Bæste Tromsø) — 훈제 연어 · 어묵 · 샌드위치 · 커피, 저렴 · 평일 08:30–16 · 토 11–16 · 일 휴무 (피클 정보)", "[RUDA](map:Ruda mat og vin Tromsø) — 북노르웨이 식재료 동네 레스토랑 · 수–목 17–22 · 금 · 일 16–22 · 토 15–22 · 월 · 화 휴무 — **2024년엔 연말~1월 휴무**, 꼭 확인", "같은 건물 Restaurant Smak은 연말 장기 휴무"]}, {"h": "Vervet · 시내 북쪽 바닷가 새 동네", "list": ["[Vervet Bakeri](map:Vervet Bakeri Tromsø) — 인기 베이커리 · 브런치 · 커피 · 평일 07–16 · 토 10–16 · **일 10–15**", "[Sumo Vervet](map:Sumo Vervet Tromsø) — 스시 · 라멘 · 아시안 · 평일 15–22(금 23) · 토 13–23 · 일 13–22 · 연휴엔 12/27 13–22만 (12/26 휴무)", "[FINT kafé & bar](map:Fint kafe bar Tromsø) — 낮엔 카페, 밤엔 바 (피클 정보)"]}, {"h": "시내", "list": ["[Svermeri](map:Svermeri Skippergata 2 Tromsø) — 빈티지 카페 · 와플 · 점심 · 매일 09–17 (겨울엔 08시부터 아침)"]}]},
      {"h": "오로라 · 산책", "list": ["**집 앞**: 시내보다 어두워 맑고 오로라가 강하면 집에서도 보여요 — 다만 가로등 · 항구 불빛에 약한 오로라는 묻힐 수 있음", "**[Prestvannet](map:Prestvannet Tromsø)** — 차 약 8분 · 숲에 둘러싸여 가로등이 적고 북쪽 하늘이 트인 호수 · 시내권 밤 산책 · 오로라에 가장 좋아요 (얼음 위 금지, 둘레길만)", "**[Charlottenlund](map:Charlottenlund Tromsø)** — 차 5~6분 · 넓은 공원 · 조명 있는 산책로 · 낮 산책용", "언덕 아래 바닷가(Kræmer · Breivika 쪽)는 항만 · 물류 지역이라 밤에 밝아요 — 오로라엔 비추천", "맑은 밤 제대로 보려면 차로 **Kvaløya 섬 초입(15~20분)** — 눈길엔 간이 아이젠"]},
      { h: "시설", chips: ["와이파이", "TV", "장작 벽난로", "전기 · 이동식 난방기", "주방", "냉장고", "오븐", "식기세척기", "식기류", "식탁", "세탁기", "온수", "침구"] },
      { h: "이용 규칙", list: [
        "최대 4명 · 흡연 · 전자담배 금지",
        "소음 제한 22:00 ~ 07:00",
        "파티 · 이벤트 · 상업적 촬영 금지"
      ]},
      { h: "환불 정책", list: [
        "**12/24 17:00 전**까지 무료 취소",
        "12/25 17:00 체크인 전 취소 시 부분 환불"
      ]},
      { h: "호스트 · 후기", list: [
        "Asbjørn (공동 호스트 Kirsten) · 경력 4년",
        "호스트 평점 4.83 (24개) · 응답률 80% (몇 시간 내 응답)",
        "숙소 평점 **5.0** — 2026년 4월 후기 2건 모두 별점 5점"
      ]}
    ],
    refs: [{ k: "예약처", v: "Airbnb 숙소 페이지", href: "https://www.airbnb.co.kr/rooms/1623739938268623685" }],
    contacts: [],
  },

  /* ---------- 숙소 2 ---------- */
  stay2: {
    eyebrow: "STAY 02 · 12/28 – 12/30 · 2박",
    title: "Lauklines Kystferie",
    original: "Standard cabin · 성인 3명 · 100m²",
    facts: [
      { k: "체크인", v: "12/28 (월) 15:00", s: "22:00 전 도착 · 리셉션 연락" },
      { k: "체크아웃", v: "12/30 (수) 10:00", s: "2박" },
      { k: "예약 코드", v: "PB72GY58WG", copy: true, s: "예약자 seungmin na" },
      { k: "총 비용", v: "7,438 NOK", s: "≈ ₩1,038,413 · 완납" }
    ],
    address: "Vasstrandvegen 578, Tromsø (Lauklines Kystferie)",
    mapQ: "Lauklines Kystferie, Vasstrandvegen 578, Tromsø",
    cancelBands: { checkin: "2026-12-28T15:00:00+01:00", bands: [
      { minDays: 60, text: "60일 전까지 — 수수료 495 NOK만 공제" },
      { minDays: 31, text: "59 ~ 31일 전 — 25% 위약금" },
      { minDays: 15, text: "30 ~ 15일 전 — 50% 위약금" },
      { minDays: -999, text: "14일 이내 — 환불 불가" }
    ], note: "취소는 반드시 서면으로" },
    sections: [
      { h: "체크인 안내", list: [
        "파손 보증(가승인)용 **신용카드 지참** — Visa / Mastercard / Eurocard (퇴실 시 이상 없으면 해제)",
        "첫날 **22:00 전 도착** 및 리셉션 연락"
      ]},
      {"h": "캐빈 구조 · 100㎡ 2층 목조 · 최대 6인", "list": ["**1층** 주방 · 거실 · 욕실(샤워·화장실) · 침실 1 (90cm 침대 1) · 현관 쪽 **장비 보관·건조실** — 눈 맞은 외투·방한화 말리기 좋음", "**2층** 침실 2 (90cm 침대 3개 방 + 2개 방) · 욕실 1 → 3명이 **방 하나씩** 사용 가능", "전통 통나무 단열 구조 + 에어컨·전기 난방 — 한겨울에도 따뜻함", "소유주(Hanna & Andreas Nilsen) 가족이 현장에 상주하는 작은 캐빈 단지 (총 6채) · 평점 4.8 / 후기 132건"]},
      {"h": "준비할 것", "list": ["**12/28 체크인 전 트롬쇠 시내에서 장보기** — 걸어갈 수 있는 거리에 식당·카페가 전혀 없음", "**샴푸 · 바디워시 미제공** (손비누만) — 개인 세면도구 챙기기"]},
      {"h": "숙소에서 즐길 거리", "list": ["**데크에서 오로라** — 전 객실 바다·피오르 전망, 도심 불빛이 없어 투어 없이 숙소에서 봤다는 후기가 많음", "**해변 프라이빗 사우나** — 투숙객 **1,995 NOK / 2시간** · 1~6인 단독 · 대형 목욕타월·가운·생수 포함", "💬 예열에 최소 2시간 걸려 **사전 예약 필수** — +47 77 65 60 80 · post@lauklines.no", "겨울 장비 대여 (스노슈즈 · 크로스컨트리 스키 · 킥슬레드 · 방한복) · 개썰매 · 순록썰매 · 빙어낚시 · 가이드 하이킹 예약 — 리셉션 문의", "캐빈 뒤편으로 바로 산책·하이킹 코스 연결"]},
      { h: "결제 내역", list: [
        "**총액 7,438 NOK (≈ ₩1,038,413) · 완납**",
        "공급가 6,641 NOK + VAT 12% 797 NOK (1박 3,719 NOK)",
        "2026-07-23 Visa 1,512 NOK · 2026-11-15 Visa 5,927 NOK — **잔액 0 NOK**",
        "확인 메일: nasong27@gmail.com"
      ]},
      { h: "포함 사항", chips: ["침대 시트(린넨)", "수건 (1인 큰 것 1 + 작은 것 1)", "퇴실 청소", "전기", "난방", "와이파이", "온수 · 냉수", "무료 주차", "헤어드라이어", "화장지", "손비누", "공용 세탁기 · 건조기", "공용 대형 냉동고"] },
      { h: "분리수거", list: [
        "보라 플라스틱 · 초록 음식물 · 파랑 종이팩·잡지·종이 · 흰색 일반 쓰레기 (쓰레기통 4개 · 색상별 봉투 구비)"
      ]},
      { h: "주방 가전 · 소모품", chips: ["토스터", "전기포트", "커피메이커 · 필터", "전자레인지", "소금 · 후추", "행주 · 핸드타월", "오븐장갑 2", "식기세척기 세제", "주방세제 · 솔", "키친롤"] },
      { h: "주방 식기 · 조리도구", details: [
        "접시 · 깊은 접시 · 작은 접시 · 수프볼 · 찻잔 · 커피잔 각 8 / 유리잔 16 · 와인잔 8 · 에그컵 6",
        "오븐용기 2 · 계량컵 · 강판 · 유리 저그 · 그레이비 보트 · 채반 · 유리볼 3 · 플라스틱 볼 · 빵바구니 · 차 거름망 · 보온병",
        "스푼 · 나이프 · 포크 · 티스푼 각 8 / 조리용 칼 5 · 칼갈이 · 가위 · 도마 3",
        "감자 필러 · 치즈 슬라이서 · 피자 커터 · 바비큐 커틀러리 · 샐러드 서버 · 뒤집개 · 스파출라 · 거품기 · 국자 2 · 스파게티 스푼",
        "캔 오프너 · 와인 오프너 · 코르크 받침 3 · 냄비 · 프라이팬 5"
      ]},
      { h: "이용 규칙", list: [
        "2박 이상 예약 전용",
        "기상(흐림 · 비 · 눈 · 약풍) 사유로 액티비티 취소 불가 · 오로라 관측 미보장",
        "캐빈 최대 정원 5+1명 · 싱글 침대 구성",
        "금연 · 반려동물 동반 불가 (알레르기 친화 객실)",
        "레이트 체크아웃은 가능할 때 유료로 문의"
      ]}
    ],
    refs: [{ k: "예약처", v: "Lauklines Kystferie", href: "https://lauklines.no" }, {"k": "캐빈 안내", "v": "Standard cabin", "href": "https://lauklines.no/en/general-information/standard-cabin/"}, {"k": "사우나", "v": "예약 안내", "href": "https://lauklines.no/en/activities/sauna/"}],
    contacts: ["post@lauklines.no", "+47 77 65 60 80"]
  },

  /* ---------- 숙소 3 ---------- */
  stay3: {
    eyebrow: "STAY 03 · 12/30 – 1/1 · 2박",
    title: "MOXY Tromsø",
    original: "Marriott 계열 · 트롬쇠 공항 옆 · 11층 Sky Bar",
    facts: [
      { k: "체크인", v: "12/30 (수)", s: "15:00부터 · 늦게 와도 OK" },
      { k: "체크아웃", v: "1/1 (금)", s: "12:00까지 · 2박" },
      { k: "예약", v: "개별 예약", s: "각자 예약 · 각자 결제" },
      { k: "총 비용", v: "각자 결제", muted: true, s: "공동 비용 합계에서 제외" }
    ],
    address: "Huldervegen 2, 9016 Tromsø",
    mapQ: "Moxy Tromso, Huldervegen 2, 9016 Tromsø",
    warn: { title: "개별 예약", tone: "info", items: [
      "3번째 숙소는 **MOXY로 확정 · 각자 개별 예약**",
      "공항 바로 옆이라 12/30 렌터카 반납 후 이동, 1/1 출국이 편해요"
    ]},
    sections: [
      { h: "위치 · 이동", list: [
        "공항까지 걸어서 약 1.6km · 20분 남짓 — **눈길에 캐리어 끌고 걷기는 어려워요** · 12/30 렌터카 반납 후에도 짐 있으면 택시",
        "시내까지 차로 약 10분 · **공항버스(Airport Express)가 MOXY 앞에 정차** — 편도 125 NOK / 왕복 200 NOK, **카드만** (현금 불가) · 20분 남짓",
        "💬 2025–26 겨울 요금 기준 — 탈 때 앱 · 버스에서 다시 확인",
        "**1/1 귀국 (10:25 출발): 8시 전후 공항으로 이동** — 걸어가기는 비추천, 택시(사전 예약 권장) · 1/1 시내버스는 **일요일 시간표** ✓ (첫차 24번 05:11 · 42번 05:25 · 26번 05:33 · 40번 05:55) · 공항버스(Airport Express) **1/1 시간표 미게시**"
      ]},
      { h: "체크인 · 시설", list: [
        "체크인 15:00 · 체크아웃 12:00 · **만 18세 이상**만 체크인",
        "리셉션 = **11층 Sky Bar Moxy** — 체크인하며 **웰컴 드링크** · 피오르 · 설산 · 활주로 전망 (오로라를 봤다는 후기도)",
        "조식 뷔페 **유료 · 1인 약 199 NOK** — 평일 06:30–10:00 / 주말 06:30–11:00",
        "피트니스 · 무료 Wi-Fi · 짐 보관 무료 · 매일 청소",
        "주차 시간당 25 / 하루 170 NOK — 12/30 렌터카 반납 후 입실이라 해당 없음",
        "💬 24시간 Grab & Go · 공용 전자레인지 · 바 음식 21시까지 — 피클 정보, 공식 확인 안 됨"
      ]},
      { h: "객실 주의", list: [
        "방이 작은 편 — 옷장 대신 **벽걸이 수납**, 캐리어 둘 다 펼치기 빠듯",
        "**객실에 전기포트 없음** — 뜨거운 물은 11층 리셉션에서 (차 · 따뜻한 음료 계획 시 참고)",
        "세면도구는 \"구비\" 정보와 \"없었다\" 후기가 엇갈림 → **샴푸 · 바디워시 챙기기** (캐빈용과 겸용)",
        "드라이어 · 수건 있음 · 욕실 바닥 난방 (후기)"
      ]},
      { h: "주변 · 12/31", "list": [], "groups": [{"h": "바로 옆", "list": ["**바로 옆 마트 · [Extra Workinnmarka](map:Extra Workinnmarka Huldervegen 8 Tromsø)** (Huldervegen 8 · 도보 1~2분) — 평소 07–23시 · 일 09–23시 · 연휴 ✓: 12/30 07–23 · **12/31 07–18** · **1/1 09–23**", "💬 12/31은 18시에 닫고 **1/1도 09시부터 영업** ✓ → 1/1 아침거리는 12/31 낮에 사 두거나, 공항 가기 전엔 아직 안 열어요 (8시 전후 출발)", "**바로 옆 식당** — [Peppes Pizza](map:Peppes Pizza Workinnmarka Tromsø) (마트와 같은 건물 · 평소 11–21시) · [Burger King](map:Burger King Langnes Huldervegen Tromsø) (도보 2분 · 작년 12/31 11–18시 영업 이력)"]}, {"h": "Jekta 쇼핑몰", "list": ["**[Jekta 쇼핑몰](map:Jekta Storsenter Tromsø)** (도보 약 14분 · 버스 42번) — 마트 · 약국 · **주류점(Vinmonopolet)** · 식당가 · 평소 평일 10–21 · 토 10–18 · 일 휴무", "💬 연말 ✓: 12/24 10–13 · 12/25–27 휴무 · 12/28–30 10–19 · **12/31 10–15** · **1/1 휴무** · 몰 안 [Shin Sushi](map:Shin Sushi Tromsø)도 같이 닫을 가능성 · 단독 출입구 [Egon Jekta](map:Egon Jekta Tromsø)는 12/26–27 · 1/1 12–22 · 12/28–31 10–22 ✓"]}, {"h": "호텔 안", "list": ["**호텔 안 (가장 확실)**: 11층 Sky Bar에서 버거 · 나초 등 저녁 주문 (21~21:30경까지) · 24시간 Grab & Go (피클 정보 · 공식 확인 안 됨) · 조식 뷔페 유료 06:30–10:00", "💬 1/1은 8시 전후 공항 이동이라 조식은 시간이 빠듯해요 — 전날 사 둔 빵 · 과일이 편해요"]}]}
    ],
    refs: [{ k: "호텔", v: "MOXY Tromsø (Marriott)", href: "https://www.marriott.com/en-us/hotels/tosox-moxy-tromso/overview/" }],
    contacts: ["+47 902 27 061"]
  },

  /* ---------- 오로라 투어 ---------- */
  aurora: {
    eyebrow: "AURORA · 12/26 (토) 17:30",
    title: "Adults Only Aurora Hunt",
    original: "투어 코드 PUDGSF · 성인 전용 · 약 6시간",
    facts: [
      { k: "집합", v: "17:20", s: "5~10분 전 밖에서 대기 · 지각 시 환불 불가" },
      { k: "투어 시작", v: "12/26 (토) 17:30", s: "약 6시간" },
      { k: "예약 번호", v: "OWL038504", copy: true, s: "예약일 2026-10-28" },
      { k: "총 비용", v: "7,350 NOK", s: "2,450 NOK × 3명 · 완납" }
    ],
    address: "Scandic Ishavshotel 앞 · Fredrik Langes gate 2, Tromsø (별도 간판 없음)",
    mapQ: "Scandic Ishavshotel, Fredrik Langes gate 2, Tromsø",
    warn: { title: "필수 — eWaiver", tone: "urgent", items: [
      "출발 **최소 24시간 전까지 3명 모두** eWaiver 작성 (12/25 17:30까지)",
      "미작성 시 방한복 · 식사 · 사진 제공 불가"
    ], cta: { label: "eWaiver 작성하기", href: "https://forms.office.com/r/Xrt2DEEeBF" } },
    sections: [
      { h: "포함 사항", chips: ["영어 가이드", "이동 교통", "식사 (수프 · 식사 · 음료)", "방한복", "삼각대", "스노우슈즈", "사진 촬영"], groups: [{"h": "포함 상세", "list": ["**방한복** (thermal suit) — 옷 위에 덧입는 용도, 안에 겹쳐 입기는 필요", "**따뜻한 가벼운 식사 · 간식 · 뜨거운 음료** — 야외 모닥불 옆에서", "**삼각대** · 야간 촬영 방법 안내 · **투어 사진** (웹용 크기)", "**소그룹 4~8명** · 미니밴 · 18세 이상"]}, {"h": "별도 · 확인 필요", "list": ["**방한 부츠**는 기본 포함 목록에 없음 — 필요하면 **eWaiver에서 따로 신청** (요금 안내 없음)", "**원본 화질 사진**은 투어 후 유료 구매", "**스노우슈즈 · 모자 · 장갑**은 공식 페이지 포함 목록에 없음 → 모자 · 장갑은 직접 챙기기", "💬 [투어 공식 페이지](https://www.wanderingowl.com/tours/adults-only-aurora-hunt/) 기준 (12/25 확인)"]}] },
      { h: "하차", list: ["사전 지정한 숙소 반경 200m 내 안전한 하차 지점", "⚠️ **공식 하차 목록에 우리 숙소(Dramsvegen 167)는 없어요** — Scandic Ishavshotel · Radisson Blu · Clarion The Edge · Thon Polar · Vervet · Breivika 크루즈 부두 등 정해진 곳 근처에만 내려 줘요 → 하차 지점을 미리 문의하고, 숙소까지 **택시 · 렌터카** 이동 계획 세우기", "💬 터널 · 다리 통제로 **MOXY · 공항 · 북극 대성당** 하차는 현재 불가 (공식 페이지 12/25 확인)"] },
      {"h": "옷차림 · 당일 준비", "list": ["**겹쳐 입기**: 울 내의 → 울 스웨터 → 다운 → 방풍 겉옷 · **청바지 · 굽 있는 신발 · 패션화는 부적합**", "기온이 **-30°C 아래**로 내려갈 수 있고, 바닥은 빙판 · 눈 · 울퉁불퉁한 길", "투어 시간은 공식 **5~8시간** — 17:30 출발이면 **22:30 ~ 다음 날 01:30** 종료 예상", "**휴대폰은 당일 계속 확인** — 막판 변경 연락이 올 수 있어요", "**여권 실물** 지참 — 없으면 환불 없이 탑승 거절될 수 있어요 ([약관](https://www.wanderingowl.com/terms-conditions/))"]},
      {"h": "흐린 날 관측 확률", "list": ["12월은 트롬쇠에서 **1년 중 가장 흐린 달** — 하늘이 흐리거나 거의 흐린 시간이 **약 79%** (WeatherSpark 평년값) · 맑거나 구름 조금인 시간은 20% 안팎", "링엔 알프스 동쪽 내륙(Tamokdalen · Skibotn)과 핀란드 Kilpisjärvi는 해안 구름이 산에 막혀 **시내보다 맑은 밤이 많은 편** — 그래서 투어가 1~3시간씩 내륙으로 달려요", "💬 \"시내가 흐린 밤에도 Skibotn은 5번 중 1번꼴 오로라 관측 (전천 카메라 527일 비교)\" · \"구름 틈을 찾는 밤 약 65~75%\"는 **피클 정리 · 출처 미확인**", "지금 하늘 확인: [Skibotn 전천 카메라 (UiT 관측소)](https://fox.phys.uit.no/ASC/BACC5.html) — 어두울 때 1분마다 갱신 · 구름 · 오로라가 바로 보여요"]},
      {"h": "오로라 헌팅 이동 경로 (편도)", "embed": {"src": "https://pickle.com/m/rvqF-ugDoVR2inJi_YQz7g", "title": "피클 미니앱", "sub": "오로라 헌팅 경로 · 관측 확률 (피클 제작)"}, "list": ["시내가 맑으면 **서쪽 해안**, 흐리면 **동쪽 내륙 → 핀란드 국경**까지 — 행선지는 당일 가이드가 예보 보고 결정"], "groups": [{"h": "5개 지점", "list": ["🌊 **[Ersfjordbotn](map:Ersfjordbotn Tromsø) (Kvaløya)** — 약 21km · 35분 · 해안이 맑을 때 1순위 · 12/28–30 캐빈과 같은 섬", "⛰️ **[Tamokdalen](map:Tamokdalen Norway)** — 약 96km · 1시간 35분 · 시내가 흐릴 때 첫 번째 내륙 대안", "🏔️ **[Skibotn](map:Skibotn Norway)** — 약 118km · 1시간 55분 · 링엔 알프스 비그늘 · Wandering Owl 일정표에 나오는 곳", "🌲 **[Dividalen](map:Dividalen Norway)** — 약 124km · 2시간 · 남동쪽 내륙 우회 (피클 정리 · 투어 일정표엔 없음)", "🇫🇮 **[Kilpisjärvi](map:Kilpisjärvi Finland) (핀란드)** — 약 162km · 2시간 30분 · 해발 약 480m 고원 · 노르웨이 쪽이 다 흐릴 때 · 투어 일정표에 나오는 곳"]}, {"h": "준비 · 참고", "list": ["**여권 실물 지참** — 핀란드로 넘어갈 수 있어 여권을 챙기라는 게 Wandering Owl 안내 (Visit Tromsø 안내엔 \"여권 또는 신분증\")", "거리 · 시간은 구글맵 기준 (스칸딕 이샤브스호텔 출발) — 눈길엔 더 걸리고, 멀리 가면 **새벽 귀가**도 가능"]}], "huntMap": {"title": "오로라 헌팅 지도", "warn": "⚠️ 투어 후기 · 공개 정보를 바탕으로 **예상한 경로**예요 — 실제 행선지는 당일 날씨 · 오로라 예보를 보고 가이드가 정해서 다를 수 있어요", "sel": "skibotn", "spots": [{"id": "start", "tag": "★", "short": "트롬쇠 집결지", "name": "Scandic Ishavshotel", "addr": "Fredrik Langes gate 2, 9008 Tromsø", "badge": "17:20 집결", "color": "#fbbf24", "at": "69.649504,18.961943", "z": 14, "x": 141.3, "y": 128.9, "lx": 151, "ly": 125, "sub": "출발지", "desc": "투어 집결지 — **17:20까지** 호텔 앞 밖에서 대기 (별도 간판 없음) · 당일 가장 맑은 쪽으로 출발", "place": "https://maps.google.com/?cid=7090371324601891497", "dir": ""}, {"id": "kvaloya", "tag": "1", "short": "크발뢰야", "name": "크발뢰야 (Ersfjordbotn)", "addr": "Ersfjordbotn, Kvaløya, Tromsø", "badge": "약 21km · 35분", "color": "#38bdf8", "at": "69.694207,18.620373", "z": 11, "x": 104.0, "y": 116.8, "lx": 48, "ly": 103, "sub": "35분", "desc": "해안이 맑을 때 1순위 — 시내에서 가장 가까운 서쪽 섬 피오르 · 12/28–30 캐빈과 같은 섬", "place": "https://maps.google.com/?cid=15538309810691760632", "dir": "https://www.google.com/maps/dir/?api=1&origin=Scandic+Ishavshotel%2C+Troms%C3%B8&destination=Ersfjordbotn%2C+Kval%C3%B8ya%2C+Troms%C3%B8%2C+Norway&travelmode=driving"}, {"id": "tamok", "tag": "2", "short": "타목 계곡", "name": "타목 계곡 (Tamokdalen)", "addr": "Tamokdalen, Balsfjord", "badge": "약 96km · 1시간 35분", "color": "#34d399", "at": "69.100000,19.700000", "z": 10, "x": 221.8, "y": 278.4, "lx": 232, "ly": 277, "sub": "1h 35m", "desc": "시내가 흐릴 때 첫 번째 내륙 대안 — 해안 구름이 산에 막혀 잘 못 넘어오는 계곡", "place": "https://maps.google.com/?cid=16824807632802961246", "dir": "https://www.google.com/maps/dir/?api=1&origin=Scandic+Ishavshotel%2C+Troms%C3%B8&destination=Tamokdalen%2C+Norway&travelmode=driving"}, {"id": "skibotn", "tag": "3", "short": "스키보튼", "name": "스키보튼 (Skibotn)", "addr": "Skibotn, Storfjord", "badge": "약 118km · 1시간 55분", "color": "#34d399", "at": "69.390858,20.267405", "z": 11, "x": 283.7, "y": 199.3, "lx": 294, "ly": 195, "sub": "1h 55m", "desc": "링엔 알프스 비그늘 — 시내가 흐려도 맑은 경우가 많은 내륙 · **투어 일정표에 나오는 곳** · [실시간 하늘 (UiT 전천 카메라)](https://fox.phys.uit.no/ASC/BACC5.html)", "place": "https://maps.google.com/?cid=18035541948993871462", "dir": "https://www.google.com/maps/dir/?api=1&origin=Scandic+Ishavshotel%2C+Troms%C3%B8&destination=Skibotn%2C+Norway&travelmode=driving"}, {"id": "dividalen", "tag": "4", "short": "디비달렌", "name": "디비달렌 (Dividalen)", "addr": "Dividalen, Målselv", "badge": "약 124km · 2시간", "color": "#34d399", "at": "68.942356,19.503509", "z": 10, "x": 200.4, "y": 321.3, "lx": 145, "ly": 332, "sub": "2h 04m", "desc": "타목 · 스키보튼도 막혔을 때 남동쪽 내륙 우회 (피클 정리 · 투어 일정표엔 없음)", "place": "https://maps.google.com/?cid=2240577977604371483", "dir": "https://www.google.com/maps/dir/?api=1&origin=Scandic+Ishavshotel%2C+Troms%C3%B8&destination=Dividalen%2C+Norway&travelmode=driving"}, {"id": "kilpisjarvi", "tag": "5", "short": "핀란드 국경", "name": "킬피스얘르비 (Kilpisjärvi, 핀란드)", "addr": "99490 Kilpisjärvi, Finland", "badge": "약 162km · 2시간 30분", "color": "#fb7185", "at": "69.044289,20.803299", "z": 11, "x": 342.2, "y": 293.6, "lx": 322, "ly": 313, "sub": "2h 29m", "desc": "노르웨이 쪽이 다 흐릴 때 — 해발 약 480m 핀란드 고원 · **여권 실물 지참** · 투어 일정표에 나오는 곳", "place": "https://maps.google.com/?cid=2738547938289447057", "dir": "https://www.google.com/maps/dir/?api=1&origin=Scandic+Ishavshotel%2C+Troms%C3%B8&destination=Kilpisj%C3%A4rvi%2C+Finland&travelmode=driving"}]}},
      { h: "취소 · 환불", list: [
        "투어 시작 **25시간 전**까지 서면 취소 — 전액 환불 (수수료 200 NOK 공제)",
        "24시간 이내 취소 · 지각 · 노쇼 — 환불 불가",
        "투어 진행 시 오로라 미관측 환불 불가"
      ]},
      {"h": "출발 전 취소 · 변경 판단", "list": ["**시내만 흐림** → 취소하지 않기 — 내륙으로 가서 볼 확률이 높아요", "**시내 + 내륙(Skibotn · Kilpisjärvi)까지 두꺼운 구름 · 강풍 · 폭설** → 변경 · 취소 검토 (도로 통제 가능)", "판단 시한: 무료 취소는 **12/25 (금) 16:30까지** (투어 25시간 전 · 200 NOK 공제) — 그 뒤엔 환불 불가", "💬 하루 전 구름 예보는 많이 바뀌어요 — [yr.no](https://www.yr.no)에서 Tromsø · Skibotn · Kilpisjärvi 를 함께 비교"]},
      {"h": "연락 · 날씨 나쁠 때", "list": [], "groups": [{"h": "연락", "list": ["**취소 · 변경 요청은 이메일 먼저 → 바로 전화 · WhatsApp으로 확인** — info@wanderingowl.com · +47 484 60 081", "💬 이 번호로 WhatsApp 응대가 빠르다는 후기가 많아요 · 업무시간 외에 **이메일만 보내고 기다리다 연락이 엇갈린** 후기도 있어요 (피클 정리 · WhatsApp 운영은 직접 확인)", "마감 **12/25 (금) 16:30**은 크리스마스 당일 — 답이 늦을 수 있으니 취소 · 변경할 거면 **12/24까지 연락** 권장", "우리 예약은 Wandering Owl **직접 예약**(예약 확인서 Rezdy) — 위 25시간 전 · 200 NOK 공제 규정 적용 (중개 사이트 예약은 조건이 달라요)"]}, {"h": "날씨 나쁠 때", "list": ["**날씨가 나빠도 먼저 취소하지 않는 편** — 구름 · 눈이 와도 맑은 곳을 찾아 멀리 달려요 · 공식 안내도 \"때로는 핀란드 국경까지\" · 다른 회사가 취소한 날 핀란드까지 1.5~3시간 달려 봤다는 후기가 많아요 (피클 정리)", "출발하면 오로라를 못 봐도 **환불 없음** → 예보가 정말 나쁘면(위 판단 기준) 업체 취소를 기다리지 말고 **마감 전에 직접 취소 · 변경 요청**"]}]},
      { h: "유의사항", list: [
        "눈 · 빙판길 200m 도보 이동 가능해야 함",
        "대여 장비 분실 · 파손 시 실비 변상",
        "여행자 보험 가입 권장",
        "비용 내역: 교통세 214.08 NOK · 식사세 35.50 NOK 포함"
      ]},
      { h: "예약자", list: ["Seungmin Na · nas627@naver.com"] }
    ],
    refs: [
      { k: "여행사", v: "Wandering Owl AS", href: "https://www.wanderingowl.com" },
      { k: "예약 확인서", v: "OWL038504", href: "https://wanderingowlnordic.rezdy.com/print/OWL038504?hash=1005df2a4dee0f640406df78095d0be2&hsa=d2FuZGVyaW5nb3dsbm9yZGlj" }
    ],
    contacts: ["info@wanderingowl.com", "+47 484 60 081"]
  },

  /* ---------- 셀프 오로라 관측 (오로라 보기 하위 탭) ---------- */
  selfaurora: {
    "eyebrow": "SELF AURORA · 투어 없는 맑은 밤",
    "title": "셀프 오로라 관측",
    "original": "숙소별 가까운 곳부터 · 렌터카 12/25 10:00 – 12/30 17:00 · 거리 · 시간은 구글맵 기준 (피클 측정)",
    "warn": {
      "title": "나가기 전 확인",
      "tone": "info",
      "items": [
        "**구름이 먼저** — 오로라 지수가 높아도 구름이 덮이면 못 봐요 → [yr.no](https://www.yr.no) 구름 예보 · 일정 카드의 오로라 칩",
        "오로라 활동: [UiT 트롬쇠 오로라 예보](https://site.uit.no/spaceweather/data-and-products/aurora/tromso/) · 내륙 하늘: [Skibotn 전천 카메라](https://fox.phys.uit.no/ASC/BACC5.html)",
        "보통 **21시 ~ 새벽 1시**에 활발 — 맑으면 일단 나가서 30분 ~ 1시간은 기다려 보기"
      ]
    },
    "sections": [
      {
        "h": "🏠 숙소 1 · 에어비앤비 (12/25–28 · 렌터카 O)",
        "list": [
          "출발: Dramsvegen 167",
          "**가볍게 (차 7~13분)**: [Prestvannet](map:Prestvannet Tromsø) 호수 (도보 약 40분 · 차 7분) — 섬 안에서 가로등이 적은 편 · [Telegrafbukta](map:Telegrafbukta Tromsø) 해변 (차 13분 · 5.4km) — 섬 남쪽 끝, 바다 쪽이 트인 곳",
          "**섬 안 바닷가**: [Sydspissen](map:Sydspissen Tromsø) — 트롬쇠 섬 남쪽 끝 · 시내 불빛에서 조금 벗어난 곳 (첫 숙소 호스트 추천)",
          "**피오르 풍경 (차 27분 · 20.3km)**: [Ersfjordbotn](map:Ersfjordbotn Tromsø) — 시내 불빛이 산에 가려지고 산 · 피오르가 함께 찍히는 대표 셀프 스팟 · 인기가 많아 차 · 투어 버스가 몰려요",
          "**시내가 흐릴 때 (차 54분 · 51.6km)**: [Laksvatn](map:Laksvatn Balsfjord) — E8 따라 남동쪽 내륙 · 해안 구름을 피할 수 있을 때가 있어요 (피클 정리)",
          "💬 Prestvannet 코스 · 주차 · 시간대는 아래 **Prestvannet 호수 · 산책 겸 관측** 칸"
        ],
        "maps": [
          {
            "label": "숙소 1 → Ersfjordbotn",
            "from": "Dramsvegen 167, 9010 Tromsø",
            "to": "Ersfjordbotn, Tromsø",
            "open": "https://www.google.com/maps/dir/?api=1&origin=Dramsvegen+167%2C+9010+Troms%C3%B8%2C+Norway&destination=Ersfjordbotn%2C+Troms%C3%B8%2C+Norway&travelmode=driving",
            "openLabel": "구글맵 길찾기"
          }
        ]
      },
      {
        "h": "🏡 숙소 2 · Lauklines 캐빈 (12/28–30 · 렌터카 O)",
        "list": [
          "출발: Vasstrandvegen 578 (Kvaløya)",
          "**기본 (0분)**: 캐빈 앞 데크 — 도심 불빛이 거의 없어 맑은 밤엔 이동 없이 숙소가 최고 (숙소에서 봤다는 후기가 많음)",
          "**캐빈 위만 흐릴 때 (차 38~43분)**: [Sommarøy](map:Sommarøy) (38분 · 31.8km) — 사방이 트인 바다 · 다리 전망 · [Grøtfjord](map:Grøtfjord Kvaløya) (43분 · 34.9km) — 북쪽 지평선이 넓게 열려 낮게 뜬 오로라에 유리",
          "⚠️ 밤 해안도로는 눈 · 빙판 · 강풍 — 구름 틈을 쫓아 멀리 가지 말고 **40분 안쪽**에서만 · 도로 상황은 [12/28 겨울 해안도로 · 조심할 점](#home?겨울 해안도로)"
        ],
        "maps": [
          {
            "label": "캐빈 → Grøtfjord",
            "from": "Lauklines Kystferie, Vasstrandvegen 578, Kvaløya",
            "to": "Grøtfjord, Norway",
            "open": "https://www.google.com/maps/dir/?api=1&origin=Vasstrandvegen+578%2C+9120+Kval%C3%B8ysletta%2C+Norway&destination=Gr%C3%B8tfjord%2C+Norway&travelmode=driving",
            "openLabel": "구글맵 길찾기"
          }
        ]
      },
      {
        "h": "🏨 숙소 3 · MOXY (12/30–1/1 · 렌터카 X)",
        "list": [
          "출발: Huldervegen 2 (공항 옆) · 도보 · 버스 · 택시",
          "**숙소 안 (0분)**: 11층 Sky Bar **옥상 테라스** — 공항 · 도로 불빛이 있어 **오로라가 강할 때** 유리 · 안에서 기다리다 뜨면 나가기",
          "**걸어서 (약 30분 · 1.8km)**: [Prestvannet](map:Prestvannet Tromsø) 호수 — 공항 반대쪽 언덕 위, 차 없이 갈 수 있는 가장 어두운 곳 · 밤길 빙판 → 간이 아이젠 · 헤드랜턴",
          "**버스 · 택시**: [Telegrafbukta](map:Telegrafbukta Tromsø) · [Fjellheisen 케이블카](#home?케이블카) (00:00까지 · 셔틀 막차 22:15) — 노선 · 시간은 Svipper 앱으로 (💬 피클: Telegrafbukta 34번 약 18분 · 케이블카 28번 약 33분 — 노선 확인 필요)",
          "⚠️ **12/31은 시내버스가 21시 이후 전면 중단** ✓ (Svipper 공식 · 막차 42번 20:25 · 26번 20:33 · 40번 20:40 · 24번 20:41) — 택시 · Uber를 **미리 예약** (12/31 밤은 택시 잡기 가장 어려움)"
        ],
        "maps": [
          {
            "label": "MOXY → Prestvannet (걸어서)",
            "from": "Huldervegen 2, 9016 Tromsø",
            "to": "Prestvannet, Tromsø",
            "open": "https://www.google.com/maps/dir/?api=1&origin=Huldervegen+2%2C+9016+Troms%C3%B8%2C+Norway&destination=Prestvannet%2C+Troms%C3%B8%2C+Norway&travelmode=walking",
            "openLabel": "구글맵 길찾기 (도보)"
          }
        ]
      },
      {
        "h": "🚶 Prestvannet 호수 · 산책 겸 관측",
        "list": [
          "섬 중앙 언덕 위 호수 한 바퀴 **1.7km · 30~45분** · 난이도 쉬움 · 24시간 무료 · 숙소 1 · MOXY에서 가까워요"
        ],
        "maps": [
          {
            "label": "Prestvannet",
            "q": "Prestvannet, Langnesvegen 33, 9016 Tromsø",
            "open": "https://maps.google.com/?cid=135143847667223419"
          }
        ],
        "groups": [
          {
            "h": "언제 가면 좋나",
            "list": [
              "**낮 10:30 ~ 13:00** 설산 · 푸른 박명 산책 — 시민박명 09:31 ~ 13:57 · 가장 밝은 때 11:44 (12월 말 기준) · 손전등 없이 설산 · 호수 감상 · 촬영",
              "**맑은 밤 20:00 ~ 23:00** 가볍게 오로라 — 섬 안에서도 주변 불빛이 적은 편"
            ]
          },
          {
            "h": "가는 법 · 주차",
            "list": [
              "숙소 1에서 차 약 7분 · 걸어서 약 40분 / MOXY에서 걸어서 약 30분 (1.8km)",
              "시내 중심에서 도보 오르막 20~30분 · 버스 **28 · 40 · 42번**",
              "주차: Prestvannet parkering (Prestvannvegen 44 또는 Stalheimvegen 19) · Langnesvegen · 학생 기숙사 근처",
              "유료 구간은 **EasyPark** 또는 **Tromsø Parkering** 앱으로 결제"
            ]
          },
          {
            "h": "코스 · 풍경",
            "list": [
              "대부분 평탄한 자갈 · 아스팔트 길 · 일부 구간은 경사가 있음",
              "자작나무 숲 사이로 본토 Tromsdalstinden 산 · Fjellheisen · 주변 섬 설산 조망",
              "섬 중앙 크로스컨트리 스키 트랙(Lysløypa Tromsøya) · 넓은 산책로와 연결"
            ]
          },
          {
            "h": "12월 주의사항",
            "list": [
              "다져진 눈 · 빙판이 많아 방한화 + **간이 아이젠** 권장",
              "산책로 일부만 조명 — 어두울 땐 **헤드랜턴 · 손전등** 필수",
              "스키 트랙 · 다른 산책로 갈림길이 많아요 — 한 바퀴만 돌 땐 계속 호수 쪽 길 유지",
              "**얼음 위 진입 금지** — 얼음이 고르지 않고 북쪽 배수구 쪽은 겨울 내내 얇을 수 있음 (시청 안전 표지 확인 전)",
              "현장에 카페 · 매점 없음 — 따뜻한 음료 · 간식 챙기기"
            ]
          }
        ]
      },
      {
        "h": "투어 없는 밤 · 기본 원칙",
        "list": [
          "**트롬쇠 섬 숙박 중** (12/25–28 · 12/30–31): Prestvannet (섬 언덕 위 호수) · Sydspissen (섬 남쪽 끝 바닷가)",
          "**캐빈 숙박 중** (12/28–30): 숙소 데크에서 바로 — 도심 불빛이 없어 투어 없이 봤다는 후기가 많음",
          "오로라 예보보다 **맑은 하늘이 먼저** — 구름 없는 날, 북쪽 하늘이 트인 곳으로",
          "방한 완전무장 · 헤드랜턴 · 보조배터리 (추위에 휴대폰 배터리가 빨리 닳음)"
        ]
      },
      {
        "h": "🌕 달빛 (여행 기간 · 계산값)",
        "list": [
          "**12/24 보름** → 12/25~27 밤엔 달이 밝고 높게 떠서 **약한 오로라는 묻히기 쉬워요** (대신 설산 · 바다가 밝게 찍힘)",
          "**12/29 이후엔 22시 무렵 달이 지평선 아래** — 어두운 하늘이라 셀프 관측에 더 유리"
        ]
      },
      {
        "h": "안전 · 매너",
        "list": [
          "**갓길 · 진입로 · 제설 공간에 세우지 않기** — 지정 주차장 · 넓은 공터에 · 도로 위 · 커브에 서서 촬영 금지",
          "어두운 도로 밖으로 나갈 땐 **반사조끼** (노르웨이 렌터카엔 기본으로 있어요)",
          "남의 집 앞 · 사유지는 피하고 조용히 · 헤드랜턴은 **빨간불이나 아래로** (다른 사람 사진을 망쳐요)",
          "체감 -10°C 아래 — 방한 완전무장 · 핫팩 · 보조배터리 (추위에 휴대폰 배터리가 빨리 닳음)",
          "전기차로 오래 기다리면 난방에 배터리가 줄어요 — 돌아올 만큼 여유 두기"
        ]
      },
      {
        "h": "휴대폰으로 찍기",
        "list": [
          "**야간 모드** · 폰을 삼각대나 차 지붕 · 바위에 고정 — 3~10초 노출",
          "플래시 끄고 · 초점은 먼 곳(무한대) · 밝기를 조금 낮추면 색이 덜 날아가요",
          "인물 사진은 헤드랜턴을 얼굴에 1~2초만 살짝 비추기"
        ]
      }
    ]
  },

  /* ---------- 렌터카 ---------- */
  car: {
    eyebrow: "RENTAL CAR · 12/25 – 12/30",
    title: "Hertz · Peugeot e-3008",
    original: "Midsize Wagon · 자동 변속 · 에어컨 · 전기차 · 무제한 주행",
    refs: [{ k: "렌터카", v: "Hertz Norway", href: "https://www.hertz.no" }],
    contacts: ["+47 4826 2000 (트롬쇠 공항 지점)"],
    facts: [
      { k: "픽업", v: "12/25 (금) 10:00", s: "1시간 홀드 → 11:00 전 수령 필수 · 유인 데스크 · 키오스크 영업 ✓" },
      { k: "반납", v: "12/30 (수) 17:00", s: "같은 지점" },
      { k: "예약 번호", v: "L662EC702E2", copy: true },
      { k: "총 비용", v: "8,808.75 NOK", s: "≈ ₩1,229,677 · 현지 결제" }
    ],
    address: "Tromsø Lufthavn Langnes, NO 9016 (공항 셀프서비스 키오스크)",
    mapQ: "Tromsø Airport Langnes",
    warn: { title: "필수 지참물", items: [
      "국내 운전면허증 + **국제운전면허증(IDP)**",
      "**본인 명의 신용카드** (직불카드 불가) · 여권",
      "보증금 약 $200 가승인"
    ]},
    breakdown: [
      { k: "차량 기본료 (6일 × 891.58)", v: 5349.48 },
      { k: "세금", v: 1653.75 },
      { k: "영업소 서비스", v: 903.92 },
      { k: "CDW (차량손실 면책)", v: 240 },
      { k: "Super Cover (완전면책)", v: 240 },
      { k: "WINTER (동계 옵션)", v: 201.6 },
      { k: "도로세", v: 160 },
      { k: "도난 보험 (TP)", v: 60 }
    ],
    sections: [
      { h: "포함 보험 · 옵션", chips: ["무제한 주행거리", "CDW", "Super Cover", "도난 보험 (TP)", "WINTER"] },
      { h: "영업소 운영시간", list: [
        "월 ~ 금 08:00 ~ 23:00 · 토 ~ 일 10:00 ~ 22:00",
        "영업시간 외 픽업 · 반납 시 625 NOK 추가 (예약 조건) — 현재 일정은 모두 영업시간 내", "**12/25 픽업 (공휴일)** ✓ 2026 약관: 공휴일은 종일 시간외 요금(750 NOK) 대상이지만 **셀프서비스 키오스크 이용 시 면제** — 이 지점은 'Tromsø Airport & Self Service Kiosk'라 키오스크로 픽업하면 추가 요금 없음", "✓ **전화 확인 완료 (12/18)**: 12/25 정상 영업 (유인 데스크 · 키오스크 모두 운영). 차량은 예약 시각(10:00) 기준 **1시간만 홀드** → **11:00 전 먼저 수령** 후 P5 주차, 11:20 일행 도착 뒤 **데스크에서 추가운전자 등록** (1인 1일 40 NOK · 키오스크 등록 불가)"
      ]},
      {"h": "12/25 수령 동선 · 추가운전자", "list": ["**09:40 도착 → 11:00 전 먼저 수령** (차량 홀드 1시간) — 수하물 찾고 **Car Rental / Bilutleie** 표지 따라 Hertz로 · 도착 면세점(주류 · 스낵) 들렀다 가도 시간 충분", "**대기는 P5 렌터카 구역**에 주차한 채로 — P5는 렌터카 전용 구역 · 일반 P1(Kiss & Fly)은 **10분까지만 무료**, 넘으면 들어온 시각부터 요금 ([Avinor](https://www.avinor.no/en/airport/tromso/parking/drop-in-parking/))", "**11:20 일행 합류 → 유인 데스크에서 추가운전자 등록** — 키오스크 등록 불가 · 1인 1일 40 NOK (지점 전화 안내) · 일행 본인 **실물 국내면허증 · 국제면허증 · 여권** 지참", "**현장 추가 보험 권유는 거절** — CDW · Super Cover · 도난(TP) · WINTER 이미 포함", "💬 Hertz 데스크 위치(터미널 안 / 주차장 옆 건물)는 공식 안내 없음 → 도착 후 표지 확인 · 차급 Peugeot e-3008 (I5 / IWAC, 피클 정리)"]},
      {"h": "차량 앞 현장 체크", "list": ["**외관 · 실내 촬영** — 범퍼 · 휠 · 유리 · 실내 사진/영상 (반납 때도 똑같이)", "**계기판 배터리 %** 사진 — 반납 기준이 수령 잔량에 따라 달라져요 (아래 반납 규칙)", "**겨울 장비**: 스파이크(징) 또는 겨울 타이어 · 성에 제거기 · 눈 빗자루 · 겨울용 워셔액", "**트렁크**: 캐리어 3개 들어가는지 — 다른 차종이 배정되면 특히 (💬 e-3008 기준 24인치 3개는 그냥, 28인치 3개는 덮개 빼고 뒷좌석 일부 접어야 — 피클 정리)", "**EasyPark에 번호판 등록** — 수령 직후 앱에 렌터카 번호판(영문 2자 + 숫자 5자) 추가 · [사용법](#info?EasyPark 앱 쓰는 법)"]},
      {"h": "반납 · 배터리 75% 규칙", "list": ["**75% 이상으로 반납하면 충전비 없음** ✓ — 수령 때 75% 미만이었다면 **그 잔량 이상**이면 OK ([Hertz 공식](https://www.hertz.no/no/no/informasjon/hjelpesenter/lading-av-elbil))", "미달이면 Hertz가 충전 + **서비스 요금 600 NOK** 추가 ✓", "**12/30 반납 직전 공항 옆 [Mer Tromsø Lufthavn](map:Mer Tromsø Lufthavn Flyplassvegen 31)** (최대 300 kW)에서 75~80% 채우고 **P5에 반납** · 계기판 사진 남기기", "충전 결제는 **Elton** 앱 — Hertz 마이페이지에서 렌트 계약에 연결해 청구도 가능 ✓"]},
      { h: "유의사항", list: [
        "셀프서비스 키오스크 이용 가능 지점",
        "항공편 **Finnair AY0541 등록 완료** ✓",
        "통행료(AutoPASS 등) · 전기 충전비 별도",
        "일정 · 반납지 변경 시 현지 요금으로 재산정될 수 있음"
      ]},
      { h: "결제 · 회원 정보", list: [
        "등록 카드 AMEX ••••2305 · 렌탈 시 현지 지불",
        "Hertz Gold Plus Rewards 15939574 · CDP: ASIA GOLD MEMBERS"
      ]}
    ]
  },

  /* ---------- 현지 정보 (출처: Visit Tromsø · tromsowinter.com · 외교부 · UiT 등, 2026-11 조사) ---------- */
  eat: {
    "eyebrow": "EAT & COFFEE",
    "title": "식당 · 카페",
    "original": "운영시간은 평소 기준 — 연휴엔 휴무·단축 영업이 많아요",
    "ai": {
      "title": "AI 추천 리스트",
      "tone": "info",
      "items": [
        "**AI(클로드, 피클) 추천 리스트**예요 — 방문하려는 곳은 영업 여부 · 시간 · 예약을 **직접 확인** 필요"
      ]
    },
    "warn": {
      "title": "연휴 주의",
      "items": [
        "**12/25·26 공휴일 · 12/27 일요일 · 12/31 새해 전야**는 휴무·단축 영업이 많아요 — 가기 전에 공식 사이트·구글맵에서 당일 영업과 예약 확인",
        "인기 식당은 **미리 예약** (특히 금·토 저녁)",
        "식당 주류는 비싼 편 · 마트 맥주 판매 시간 제한은 **추가 정보** 탭 참고"
      ]
    },
    "holiday": {
      "h": "연휴에 문 여는 곳 (✓ 2026-12-18 공식 확인)",
      "list": [
        "**굵은 시간 = 2026 공식 확인 ✓ (12/18)** · 💬 회색 줄은 작년 기준이라 꼭 확인 · 주방은 보통 마감 1시간 전에 닫아요"
      ],
      "groups": [
        {
          "h": "12/25 (금) · 크리스마스",
          "list": [
            "[Mathallen](map:Mathallen Tromsø) **15–21**",
            "[Hard Rock Cafe](map:Hard Rock Cafe Tromsø) **14–21**",
            "[Pincho Nation](map:Pincho Nation Tromsø) **15–23**",
            "[Bjørk](map:Bjørk restaurant Tromsø) **15–21**",
            "[Fjellstua](map:Fjellstua Fjellheisen Tromsø) (카페) **09–23:30**",
            "🛒 마트는 [Coop Prix Myreng](map:Coop Prix Myreng Tromsø) · [Coop Prix Strandkanten](map:Coop Prix Strandkanten Nord Tromsø)만 **09–23** ✓",
            "💬 작년 기준 (2026 미확인): [Full Steam](map) 11–22 · [Bread & Wine](map) 15–22 · [Casa Inferno](map) 16–22 · [Yonas](map) 11–22 · [Pastafabrikken](map) · [McDonald's](map:McDonald's Storgata 70 Tromsø) · [Burger King Storgata](map:Burger King Storgata Tromsø) · [BurgerMan](map:BurgerMan Storgata 22 Tromsø) · [Kaffebønna](map:Kaffebønna Stortorget Tromsø)",
            "❌ 휴무 ✓: Sumo Vervet · Skirri · Dragøy · RUDA · HAV · Egon Jekta · Smak · [Clarion The Edge](map) 크리스마스 뷔페는 **매진** ✓"
          ]
        },
        {
          "h": "12/26 (토) · 박싱데이 — 다시 여는 곳 많음",
          "list": [
            "[Skirri](map) **14–22**",
            "[Dragøy Kystens Mathus](map) **12–18**",
            "[Mathallen](map:Mathallen Tromsø) **15–21**",
            "[Egon Jekta](map:Egon Jekta Tromsø) **12–22**",
            "[Hard Rock Cafe](map:Hard Rock Cafe Tromsø) **14–21**",
            "[Pincho Nation](map:Pincho Nation Tromsø) **12–22:15**",
            "[OHMA](map:OHMA Tromsø) **19–03**",
            "💬 작년 기준 (2026 미확인): [Arctandria](map) 16–22 · [Skarven Grill](map) 15:30–22 / Pub 11–01 · [Full Steam](map) 11–22 · [Bread & Wine](map) 15–22 · [Casa Inferno](map) 16–22 · [Yonas](map) 11–22 · [Egon Sentrum](map) 11–24 · [Helmersen](map) 10–23:30 · [Backstube](map)(베이커리) 09–16",
            "❌ 휴무 ✓: Sumo"
          ]
        },
        {
          "h": "12/27 (일)",
          "list": [
            "[Sumo Vervet](map) **13–22**",
            "[Skirri](map) **14–22**",
            "[Dragøy Kystens Mathus](map) **12–18**",
            "[HAV Sushi & Ramen](map:HAV Sushi Ramen Tromsø) **12–19**",
            "[Mathallen](map:Mathallen Tromsø) **15–21**",
            "[Egon Jekta](map:Egon Jekta Tromsø) **12–22**",
            "[RUDA](map:Ruda mat og vin Tromsø) — 평소 일요일 16–22 예상 (공지 없음)",
            "💬 작년 기준 (2026 미확인): [Bread & Wine](map) 13–22 · [Pastafabrikken](map) 14–22 · [Walter & Leonard](map) 15–22 · [Suvi](map) 15–21 · [Ølhallen](map) 13시~ · [Burgr](map) · [Yonas](map) · [Casa Inferno](map) · [Egon Sentrum](map) · 카페 [Smørtorget](map) · [Kaffebønna](map) · [Svermeri](map)"
          ]
        },
        {
          "h": "12/31 (목) · 새해 전야",
          "list": [
            "[Skirri](map) **16–22**",
            "[Dragøy Kystens Mathus](map) **10–18**",
            "[Egon Jekta](map:Egon Jekta Tromsø) **10–22**",
            "[Hard Rock Cafe](map:Hard Rock Cafe Tromsø) **14–01 (주방 21시 마감)**",
            "[Pincho Nation](map:Pincho Nation Tromsø) **15–22**",
            "[HAV Sushi & Ramen](map:HAV Sushi Ramen Tromsø) **12–20**",
            "[OHMA](map:OHMA Tromsø) **19–03**",
            "[Fjellstua](map:Fjellstua Fjellheisen Tromsø) (카페) **09–23:30**",
            "🥂 특별 디너 ✓: [Clarion The Edge](map) 뷔페 **2부제 17–19 / 20–22** · 성인 695 · 어린이 295 NOK (3코스 디너쇼 895 NOK는 매진)",
            "🥂 [Hildr](map) 1부 17시 / 2부 20시 · 3코스 **2,500 NOK** ✓ · [Suvi](map) 18시 4코스 **1,599** / 21시 5코스 **2,500 NOK** ✓",
            "💬 작년 기준 (2026 미확인): [Full Steam](map) 11–22 · [Casa Inferno](map) 16–22 · [Yonas](map) 11–18",
            "❌ 휴무 · 만석 ✓: Sumo Vervet 휴무 · Mathallen 4코스 만석"
          ]
        },
        {
          "h": "1/1 (금) · 새해",
          "list": [
            "[Sumo Vervet](map) **15–22**",
            "[Egon Jekta](map:Egon Jekta Tromsø) **12–22**",
            "[Hard Rock Cafe](map:Hard Rock Cafe Tromsø) **12–21**",
            "[HAV Sushi & Ramen](map:HAV Sushi Ramen Tromsø) **12–19**",
            "[Fjellstua](map:Fjellstua Fjellheisen Tromsø) (카페) **09–23:30**",
            "❌ 휴무 ✓: Mathallen · Skirri · Dragøy · RUDA"
          ]
        },
        {
          "h": "참고",
          "list": [
            "'작년 기준'은 지역 신문 Nordlys 작년 목록 (피클 정리 · 2026 공지 미확인 — Full Steam · Casa Inferno · Yonas · Pastafabrikken · Arctandria · Skarven · Egon Sentrum · Helmersen · Backstube · Peppes · Burger King Langnes · Shin Sushi · Bread & Wine은 연말 예약만 받는 중) — 가기 전 · 예약할 때 꼭 확인",
            "작년엔 **1월까지 쉰 곳**: Smak · Emmas · Bryggejentene 등 (2024 기준) — 아래 목록의 이 식당들은 연말에 못 갈 수 있어요 (Mathallen은 올해 12/25–30 영업 ✓)"
          ]
        }
      ]
    },
    "groups": [
      {
        "title": "시푸드 · 파인다이닝 (예약 필수)",
        "items": [
          {
            "name": "Fiskekompaniet",
            "price": "$$$$",
            "desc": "항구 앞 대표 시푸드. 점심 아라카르트가 저녁 코스(3·5코스)보다 부담이 적어요",
            "hours": "점심 월–토 11:30–14:00 (평일 15:00까지라는 안내도 있음) · 저녁 월–토 17:00–22:00 · 일 휴무",
            "addr": "Killengreens gate 6",
            "map": "https://maps.google.com/?cid=17982134320915230315"
          },
          {
            "name": "Restaurant Smak",
            "price": "$$$$",
            "desc": "트롬쇠 대표 북유럽 테이스팅 코스 (약 2,500 NOK · 16–18코스 · 4–5시간). 좌석이 적어 예약 경쟁이 치열하고 보증금 필요",
            "hours": "수–토 18:00–24:00 · 일–화 휴무",
            "addr": "Stakkevollvegen 39",
            "map": "https://maps.google.com/?cid=4979463353818118703"
          },
          {
            "name": "Emmas Drømmekjøkken",
            "price": "$$$$",
            "desc": "트롬쇠 대성당(시내 Domkirke) 맞은편, 노르웨이식 테이스팅 메뉴",
            "note": "리노베이션으로 임시 휴업 중이라는 정보가 많아요 — 재개 여부 확인 필요",
            "hours": "화–토 저녁 (재개 시 확인)",
            "addr": "Kirkegata 8",
            "map": "https://maps.google.com/?cid=10759602435588270016"
          },
          {
            "name": "Arctandria",
            "price": "$$$",
            "desc": "항구 Vertshuset Skarven 2층, 북노르웨이 전통 해산물",
            "hours": "월–목 16:00–22:00 · 금–토 16:00–23:00 · 일 휴무",
            "addr": "Strandtorget 1",
            "map": "https://maps.google.com/?cid=4643929146814904705"
          }
        ]
      },
      {
        "title": "노르웨이 로컬 · 비스트로",
        "items": [
          {
            "name": "Bardus Bistro",
            "price": "$$",
            "desc": "순록 버거 · 제철 로컬 비스트로 요리. 점심이 비교적 합리적이고 옆 바에서 한잔하기 좋음 (예약 권장)",
            "hours": "화–금 11:00–15:00 · 16:00–22:00 / 토 12:00–15:00 · 16:00–22:00 · 일·월 휴무",
            "addr": "Cora Sandels gate 4",
            "map": "https://maps.google.com/?cid=6013747455949090020"
          },
          {
            "name": "Mathallen Tromsø",
            "price": "$$$",
            "desc": "북노르웨이 식재료 모던 비스트로 · 작은 델리도 있음",
            "hours": "월–토 점심 11:00–15:00 · 저녁 17:00–22:00 · 일 휴무",
            "addr": "Grønnegata 60",
            "map": "https://maps.google.com/?cid=14836058510433319348"
          },
          {
            "name": "Hildr Gastro Bar",
            "price": "$$$",
            "desc": "지역 해산물 · 허브를 쓰는 아늑한 가스트로 바",
            "hours": "화–토 18:00–22:00 · 일·월 휴무 (확인 필요)",
            "addr": "Skippergata 11",
            "map": "https://maps.google.com/?cid=17661979957214610675"
          },
          {
            "name": "Maskinverkstedet",
            "price": "$$",
            "desc": "옛 조선소 작업장을 고친 Vervet 해안가 비스트로",
            "hours": "월–토 점심 · 저녁 · 일 휴무 (확인 필요)",
            "addr": "Nordøstpassasjen 49",
            "map": "https://maps.google.com/?cid=7468916533296865478"
          },
          {
            "name": "Full Steam Tromsø",
            "price": "$$",
            "desc": "어업 역사가 담긴 항구 목조 건물, 생선 · 대구 요리 (해안 박물관 함께)",
            "hours": "월–토 11:00–22:00 · 일 11:00–18:00 (확인 필요)",
            "addr": "Søndre Tollbodgate 3",
            "map": "https://maps.google.com/?cid=3127136208423542837"
          },
          {
            "name": "Skarven Kro",
            "price": "$$",
            "desc": "항구 앞 캐주얼 펍 겸 식당 — 생선 수프 · 순록 버거 · 와플",
            "hours": "매일 11:00부터",
            "addr": "Strandtorget 1",
            "map": "https://maps.google.com/?cid=16022609803222577800"
          },
          {
            "name": "Ølhallen (Mack)",
            "price": "$$",
            "desc": "1928년 문을 연 트롬쇠에서 가장 오래된 펍 — Mack 양조장 탭룸, 탭 맥주 60종 이상 · 옆 Kjeller 5에서 양조장 투어",
            "hours": "월–목 12:00–00:30 · 금–토 12:00–01:30 · 일 13:00–18:00 (시즌)",
            "addr": "Storgata 4",
            "map": "https://www.google.com/maps/search/?api=1&query=%C3%98lhallen+Storgata+4+Troms%C3%B8"
          }
        ]
      },
      {
        "title": "캐주얼 · 피자 · 버거 · 아시안",
        "items": [
          {
            "name": "Burgr",
            "price": "$",
            "desc": "레트로 게임 콘셉트 가성비 수제버거 · 밀크셰이크 — 예약 안 받음 (선착순)",
            "hours": "매일 12:00–22:00",
            "addr": "Skippergata 6A",
            "map": "https://maps.google.com/?cid=13820675339499060405"
          },
          {
            "name": "Casa Inferno",
            "price": "$$",
            "desc": "화덕 피자 인기 맛집 — 해산물이 질릴 때. 예약은 일–목만 가능, 포장 가능",
            "hours": "일–화 16:00–22:00 · 수–토 16:00–23:00",
            "addr": "Vestregata 2",
            "map": "https://maps.google.com/?cid=2146077502820686340"
          },
          {
            "name": "Yonas Pizzeria",
            "price": "$$",
            "desc": "1974년부터 영업한 피자집, Radisson Blu 옆 · 북극 대성당이 보이는 바닷가",
            "hours": "매일 11:00–23:00",
            "addr": "Sjøgata 7",
            "map": "https://maps.google.com/?cid=8029326161991184215"
          },
          {
            "name": "Sumo Vervet",
            "price": "$$",
            "desc": "스시 · 따뜻한 아시안 요리",
            "note": "연휴 공식 시간표: 12/24–26 · 12/31 휴무 / 12/27 13:00–22:00 / 12/28–30 15:00–22:00 / 1/1 15:00–22:00",
            "hours": "평일 15:00–22:00 · 주말 13:00–22:00",
            "addr": "Nordøstpassasjen 43",
            "map": "https://maps.google.com/?cid=1412683388499850784"
          }
        ]
      },
      {
        "title": "카페",
        "items": [
          {
            "name": "Risø mat og kaffebar",
            "price": "$$",
            "desc": "트롬쇠 대표 스페셜티 커피 · 시나몬롤 · 가벼운 점심",
            "hours": "평일 08:00부터 · 토 09:00–17:00 · 일 휴무 (출처마다 마감 시간이 달라요)",
            "addr": "Strandgata 32",
            "map": "https://maps.google.com/?cid=10895374863184765445"
          },
          {
            "name": "Smørtorget",
            "price": "$$",
            "desc": "빈티지 소품샵 겸 아늑한 카페 — 따뜻한 점심 · 케이크 · 오트밀 죽",
            "hours": "월–금 08:00–18:00 · 토 10:00–18:00 · 일 11:00–18:00",
            "addr": "Sjøgata 11 (Fredrik Langes gate 쪽)",
            "map": "https://maps.google.com/?cid=3251428853782886088"
          },
          {
            "name": "Kaffebønna (Stortorget)",
            "price": "$",
            "desc": "1998년부터 이어온 트롬쇠 스페셜티 커피 원조 — 샌드위치 · 베이커리, 시내에 지점 여러 곳",
            "hours": "월–금 07:30–18:00 · 토 09:00–18:00 · 일 10:00–18:00",
            "addr": "Stortorget 3",
            "map": "https://www.google.com/maps/search/?api=1&query=Kaffeb%C3%B8nna+Stortorget+3+Troms%C3%B8"
          },
          {
            "name": "Svermeri Kafé og Redesign",
            "price": "$$",
            "desc": "아늑한 빈티지 카페 — 아침 · 키시 점심 · 치즈케이크, 바깥 화롯가 자리",
            "hours": "매일 09:00–17:00",
            "addr": "Skippergata 2",
            "map": "https://www.google.com/maps/search/?api=1&query=Svermeri+Skippergata+2+Troms%C3%B8"
          },
          {
            "name": "Clarion Hotel The Edge",
            "price": "",
            "desc": "연휴용 대안 — 12/25 크리스마스 디너 뷔페 17:00–22:00, 12/31 새해 전야 뷔페 (사전 예약 · 선결제)",
            "hours": "행사별 예약",
            "addr": "Kaigata 6",
            "map": "https://maps.google.com/?cid=569256658187534540"
          }
        ]
      }
    ]
  },

  info: {
    draft: false,
    notice: "확인하면서 계속 업데이트 합니다",
    eyebrow: "LOCAL INFO",
    title: "추가 정보",
    original: "출발 직전에 한 번 더 확인하세요 · 영업시간은 매년 조금씩 달라요",
    warn: { title: "연휴 주의 — 도착일(12/25)은 마트 대부분 휴무", items: [
      "**12/24(목)** 상점 대부분 13시 전후 마감 (법적으로 16시까지) · 마트·주류점(Vinmonopolet) 15시 전후",
      "**12/25(금)** 여는 마트는 **Coop Prix Myreng · Strandkanten (09–23)** 두 곳 ✓ · **12/26(토)** Joker 마트(10–23) · Extra(09–23)도 영업 ✓ · 주유소 편의점 · 일부 식당",
      "**12/31(목)** Jekta · 주류점 15시 · Extra · Eurospar · KIWI 18시 마감 ✓ · **1/1(금)** Joker 12–23 · Extra 09–23만 영업 ✓ (Jekta · 큰 마트 · 주류점 휴무)",
      "**12/25 ~ 12/27**(공휴일·일요일)에는 마트에서 맥주도 팔지 않아요 · 큰 마트 · 쇼핑몰은 **12/28(월)**부터 영업"
    ]},
    sections: [
      {
        "h": "첫날 먹을거리 · 연휴 마트",
        "list": ["아래 영업시간은 **2026년 공식 연휴 시간표** (12/18 확인) ✓ — Circle K만 연휴 안내 없음"], "groups": [{"h": "12/25 문 여는 곳", "list": ["**12/25(금)에 여는 마트는 2곳** ✓ — **[Coop Prix Myreng](map:Coop Prix Myreng Tromsø)** (Myrengvegen 65 · 숙소에서 차 5분) · **[Coop Prix Strandkanten](map:Coop Prix Strandkanten Nord Tromsø)** (Hjalmar Johansens gate 27) · 둘 다 09:00–23:00 · 12/26 · 12/31 · 1/1도 09–23 (Strandkanten은 12/26도) · 작년엔 열었던 Joker Storgatbakken은 올해 12/25 **휴무**", "🅿️ 주차 (피클 · 구글맵 사진 기준): **Myreng**은 주택가 상가 1층이라 **매장 입구 바로 앞**에 차 댈 곳이 있어 편함 · **Strandkanten**은 신축 아파트 1층 상가라 도로변이나 근처 유료 주차장 ([Himmel og Hav APCOA](map:Himmel og Hav parkering Tromsø) · [Strandvegen 2-4](map:Strandvegen 2 parkering Tromsø)) — 무료 여부는 공식 표기 없음 → 매장 앞 **P 표지판 · EasyPark 구역 번호** 확인", "숙소 옆 **Joker Dramsveien** (Dramsvegen 153) · 12/24 09:00–15:00 · **12/25 휴무** · 12/26–27 10:00–23:00 · 12/28–31 07:30–23:00 · 1/1 12:00–23:00 ✓", "물·커피·샌드위치 정도는 공항→숙소 길목 **Circle K Breivika** (Terminalgata 24, 주유소 편의점) · 평소 24시간, 연휴 시간은 따로 안내 없음 (+47 77 67 58 80)"]}, {"h": "술 · 식사", "list": ["**12/25(금) ~ 12/27(일) 마트 맥주 판매 불가** (공휴일·일요일) · 주류점(Vinmonopolet) 12/25–27 휴무 · 12/28–30 10–18 · 12/31 10–15 · 1/1 휴무 ✓ → 현지 주류는 **12/28(월)부터**, 필요하면 출국 전 면세점에서", "12/25 저녁은 문 연 식당이 적으니 미리 확인하거나, 첫 끼 간단한 먹을거리를 챙겨가는 걸 추천"]}],
        "maps": [
          { "label": "Coop Prix Myreng · 12/25 영업 (숙소에서 차 5분)", "q": "Coop Prix Myreng, Myrengvegen 65, 9011 Tromsø" },
          { "label": "Coop Prix Strandkanten Nord · 12/25 영업", "q": "Coop Prix Strandkanten Nord, Hjalmar Johansens gate 27, 9007 Tromsø" },
          {
            "label": "Joker Storgatbakken · 12/26부터 영업 (12/25 휴무)",
            "q": "Joker Storgatbakken, Storgata 132, 9008 Tromsø",
            "open": "https://maps.google.com/?cid=18336980429892421008"
          },
          {
            "label": "Joker Dramsveien · 숙소 옆",
            "q": "Joker Dramsveien, Dramsvegen 153, 9010 Tromsø"
          },
          {
            "label": "Circle K Breivika · 24시간",
            "q": "Circle K Breivika, Terminalgata 24, 9019 Tromsø",
            "open": "https://maps.google.com/?cid=11121943950085116745"
          }
        ]
      },
      { h: "극야 · 밝은 시간", list: [
        "이 기간 트롬쇠는 **해가 뜨지 않아요** (극야, 정오 무렵 태양 고도 약 -3°)",
        "밝은 시간(박명)은 **약 09:30 ~ 14:00**, 가장 밝은 때는 11:45 전후",
        "12/28 해안 드라이브 · 12/29 Sommarøy는 **10시 전후 출발**해야 밝을 때 경치를 볼 수 있어요 (12/28은 체크아웃을 앞당기는 것도 방법)",
        "오로라는 어두운 저녁~새벽, 구름이 관건 — yr.no 구름 예보와 함께 보세요"
      ]},
      { h: "12/31 새해맞이", list: [
        "**Arctic Cathedral 새해 콘서트 21:00 — 매진** ✓ (공식 SOLD OUT · 현장 판매 · 대기 명단 안내 없음) · 대성당은 12/31 11:00–16:00 개방 · 18:00 예배만", "대안 저녁: Clarion The Edge 새해 뷔페 2부 20:00 · Hildr 2부 20:00 · Suvi 21:00 · Hard Rock Cafe 14:00–01:00 — 자세한 건 [식당 › 연휴에 문 여는 곳](#eat?연휴에 문 여는 곳)", "**12/31 시내버스는 21시 이후 전면 중단** ✓ — 저녁 이동 · 귀가는 택시 (미리 예약)",
        "자정 불꽃놀이 감상 추천 장소: Fjellheisen 정상 · Strandtorget · 항구 쪽 (공식 시작 시간은 미발표)",
        "Fjellheisen 케이블카는 연휴에도 **매일 09:00–00:00 정상 운행** ✓ (2026 공식) · 강풍 시 갑자기 멈출 수 있어요 · 셔틀 막차 22:15"
      ]},
      { h: "겨울 운전 · 전기차", list: [
        "도로 상황: 노르웨이 번호로 **175** / 한국 번호로 **+47 221 75 175** · vegvesen.no",
        "차간 거리 넓게, 커브·교차로 전 감속, 미끄러운 길에선 크루즈 컨트롤 끄기",
        "갓길에 내릴 땐 반사 조끼 · 차에 방한복·물·손전등 두기",
        "전기차는 추위에 주행거리가 줄어요 → 시내 급속충전소(예: Traasdahl 급속충전, Jekta 쇼핑몰)에서 채우고 출발",
        "Kvaløya 캐빈 충전 가능 여부는 캐빈에 문의 (post@lauklines.no) · 충전소는 아래 **전기차 충전** 참고"
      ]},
      {"h": "겨울 도로 실제 모습 (12월 말 · 극야)", "cards": [{"img": "/assets/img/road-winter.jpg", "title": "① 평상시 — 제설된 외곽 · 피오르 도로", "sub": "다져진 눈(압설) 노면이 기본 · 밝은 시간 10~14시", "list": ["아스팔트보다 **단단히 다져진 눈**이 기본 — 겨울 타이어여도 **제동거리가 몇 배** 길어요 → 앞차와 넉넉히 · 급제동 · 급핸들 금지", "왕복 2차선도 눈이 쌓여 좁아 보여요 — 마주 오는 차가 보이면 **미리 속도 줄이고 오른쪽으로**"]}, {"img": "/assets/img/road-poles.jpg", "title": "② 눈 내린 직후 — 차선이 안 보이는 길", "sub": "양옆 빨간 막대(brøytestikker)가 도로 끝", "list": ["갓 내린 눈에 차선이 안 보이면 양옆 **주황 · 빨간 막대 안쪽**이 도로 — 막대를 기준으로 주행", "눈발 · 안개로 하늘과 바닥 경계가 흐릴 땐 **상향등 대신 하향등 · 안개등** (상향등은 눈에 반사돼 더 안 보여요)"]}, {"img": "/assets/img/road-vasstrandvegen.jpg", "title": "③ 캐빈 가는 길 · Vasstrandvegen", "sub": "폭설 땐 양옆 눈벽 · 눈사태 통제 확인", "list": ["눈이 많이 오면 양옆에 **눈벽**이 높게 쌓여 1.5차선처럼 좁아지는 구간이 있어요 — 맞은편 차와 비켜 갈 넓은 곳에서 기다리기", "폭설 · 강풍 · 기온이 오르는 날엔 **Kattfjordeidet(Fv862)** · Vasstrand 쪽이 눈사태 위험으로 통제될 수 있어요 — 실제로 Vasstrand 주민이 눈사태 위험으로 대피한 적이 있어요", "**12/28 출발 전 [vegvesen.no](https://www.vegvesen.no/trafikk/) 확인 필수** · 💬 사진: 피클 제공 (Vasstrandvegen 제설 장면으로 소개)"]}, {"img": "/assets/img/road-night.jpg", "title": "④ 밤 · 해안도로 (Kvaløya)", "sub": "바닷바람 · 다리 위 블랙아이스", "list": ["바다 옆은 낮에 녹은 눈이 밤에 투명한 **블랙아이스**로 얼기 쉬워요 — 특히 **다리 위**(시내 ↔ Kvaløya [Sandnessundbrua](map:Sandnessundbrua Tromsø) 등)는 크루즈 컨트롤 끄고 서행", "오로라가 보여도 **도로 위 급정차 금지** — 제설된 넓은 갓길 · 주차 공간에 들어가 비상등 켜고 정차", "💬 사진은 분위기 예시 (렌터카 회사 홍보 이미지)"]}], "list": ["💬 **시내**: 큰 도로 · 언덕길은 수시로 제설되지만 **골목 언덕은 빙판**이 많아요 — 눈 많이 온 날엔 지름길보다 큰 도로로"]},
      {"h": "주차 · 시내", "figure": {"src": "/assets/img/parking-sign.svg", "alt": "노르웨이 주차 표지판 읽는 법 예시", "caption": "예시 그림 — 시간 · 요금은 장소마다 달라요"}, "list": [], "groups": [{"h": "규칙 · 표지판", "list": ["시내는 **표지판이 있는 곳에만** 주차 — 표지판 없는 곳은 주차 금지, 불법 주차는 견인될 수 있어요", "평일 낮 시내엔 무료 주차가 없어요 · 저녁 · 주말엔 무료인 곳도 있어요 (표지판 기준) · **전기차도 요금 같음**", "**시간 표지판 = 위 표지판이 적용되는 시간** — 숫자만 = 평일(월–금) · (괄호) = 토요일 · **빨간 숫자** = 일요일 · 공휴일", "💬 P · 요금(Avgift) 아래면 그 시간에만 요금 · 시간 제한 — 빨간 숫자가 없으면 일요일 · 공휴일은 무료 / **주차 금지** 표지판 아래면 그 시간에만 금지", "💬 **12/25 · 12/26은 공휴일**이라 일요일 규칙이 적용돼요", "길가 주차는 보통 **최대 1~2시간** (Maks 1 time / 2 timer) · 거주자 전용(Beboerparkering) · 장애인 · 오토바이 칸은 주차 금지"]}, {"h": "주차장 (오래 머물 때)", "list": ["오래 머물 땐 주차장: **[Fjellet P-hus](map:Fjellet P-hus Tromsø)** — 시내 지하 터널 약 900면 · 높이 제한 2.2m · 24시간 · 눈 걱정 없음", "💬 요금(대략): 월–토 08–18시 시간당 40~45 NOK · 그 외 20~25 NOK · 하루 최대 400~450 NOK — 들어갈 때 티켓 받고 나가기 전 정산기에서 카드 결제", "[Seminaret P-hus](map:Seminaret P-hus Tromsø) (다리 쪽 · 요금 비슷 · EasyPark 가능) · [Vervet 주차장](map:Vervet parkeringshus Tromsø) (번호판 인식 · 첫 15분 무료, 피클 정보)"]}]},
      {"h": "EasyPark 앱 쓰는 법", "list": ["출국 전 [EasyPark](https://www.easypark.com/) 앱 설치 → 한국 번호로 가입 → 해외결제 카드 / Apple Pay 등록 · 기본 요금제(건당 수수료)면 충분", "렌터카 받으면 앱에 **번호판 등록** (영문 2자 + 숫자 5자)", "주차 후 표지판 · 정산기에 적힌 **구역 번호(4~5자리)**가 앱 화면과 같은지 확인 → 나올 시각 맞추고 **Start**", "일찍 돌아오면 **Stop** — 실제 주차한 시간만 결제 · 무료 시간대는 돈이 안 나가요 · 최대 시간(Maks)을 넘기는 연장은 안 돼요", "정산기로 낼 땐 영수증을 **앞유리 안쪽, 밖에서 보이게** 두기", "💬 Fjellet P-hus · 공항 주차장은 EasyPark로 결제 불가"]},
      {"h": "전기차 충전 (Peugeot e-3008 · CCS2)", "list": [], "groups": [{"h": "결제 · 요금", "list": ["앱은 **Elton** 하나면 Mer · Circle K · Kople(Kiwi) 결제 ✓ · 시내 **Eviny(Alti Nerstranda)는 Bilkraft 앱** 또는 충전기에서 카드 결제", "새 급속충전기는 대부분 **카드 · Apple Pay로 바로 결제** (카드는 조금 비쌀 수 있음)", "트롬쇠 급속충전 요금 **약 4.75 ~ 7.89 NOK/kWh** · 평균 약 7 NOK (ladr.no 12/18 기준)", "💬 겨울엔 80% 충전으로 실주행 **약 250 km** 정도로 잡기 (피클 추정 · 기온 · 속도에 따라 달라요)", "💬 출력 · 단가 · 빈자리는 수시로 바뀌어요 — 출발 전 Elton · [PlugShare](https://www.plugshare.com/)에서 실시간 확인 · 반납 75% 규칙은 [렌터카 탭](#car?배터리 75%)"]}, {"h": "어디서 충전 (일정별)", "list": ["**숙소(Airbnb) 근처**: [Circle K Breivika](map:Circle K Breivika Tromsø) (Terminalgata 24) **최대 400 kW** ✓ · Elton · 연중 24시간 주유소 · [Kiwi Stakkevollvegen](map:Kiwi Stakkevollvegen 11 Tromsø) (Kople) **350 kW** ✓ · Elton · 단가 싼 편", "**12/28 캐빈 출발 전 (시내)**: [Alti Nerstranda](map:Nerstranda Tromsø) 지하 주차장 (Strandgata 9) Eviny **200 kW** ✓ · **Bilkraft** — ⚠️ 쇼핑몰 주차장이라 **월–금 9–20 · 토 10–18 · 일 휴무**, 연휴엔 닫혀 있을 수 있어요", "**12/28 캐빈 출발 전 (공항 방면)**: [Jekta 쇼핑몰 Mer](map:Jekta Storsenter Tromsø) (Karlsøyvegen 12) **200 kW** ✓ · Elton — 장보기와 함께 · 💬 24시간 이용 여부는 공식 확인 못 함", "**12/29 Sommarøy 쪽**: [Havfrua kro](map:Havfrua kro Sommarøy) 급속 (Kvaløya 서쪽 · 200 kW · Elton — 피클 정보)", "**12/30 공항 반납 직전**: [Mer Tromsø Lufthavn](map:Mer Tromsø Lufthavn Flyplassvegen 31) (Flyplassvegen 31) **최대 300 kW** ✓ · Elton — 75~80% 채우고 P5 반납", "**다리 건너 (케이블카 · 북극 대성당 방면)**: [AMFI Pyramiden](map:AMFI Pyramiden Tromsø) Mer 150 kW", "💬 Airbnb(Dramsvegen 167)엔 충전기 없음 · Lauklines 캐빈은 충전 사양 미공개 → **12/28 이동 전 시내 · Jekta에서 80% 이상 채우고 출발**"]}]},
      {"h": "버스 (Svipper)", "list": [], "groups": [{"h": "앱 · 요금", "list": ["트롬쇠 시내버스 · 지역버스는 **[Svipper](https://svipper.no/)** — 앱 하나로 노선 · 실시간 도착 확인 · 표 구매 (문자 인증번호로 로그인)", "**현금 안 받아요** (2026년 2월부터) → 앱 · 정류장 발매기 · 버스 안에서 **Visa / Mastercard** 터치 결제", "요금 (시내 1존 · 성인): **1회권 50 NOK** (90분 안 환승 무료) · **24시간권 140 NOK**", "💬 한산한 시간 할인 1회권: 평일 09–14시 · 17–01시 (약 30 NOK · 피클 정보) · 7일권 약 327 NOK (피클 정보)", "앱 표는 **타기 전에 활성화(Activate)** — 시내버스는 기사 확인 없이 타지만 검표 때 없으면 벌금 (현장 약 1,200 NOK)"]}, {"h": "노선", "list": ["공항 ⇄ 시내: **24 · 26 · 40 · 42번** 모두 공항 정류장(Tromsø lufthavn) 정차 · 시내버스는 캐리어 둘 곳이 좁아요", "숙소 1 ⇄ 시내 · 공항: **24번** (Greholtvegen) · 시내 → 케이블카: **26번** (Fjellheisen 하차)"]}, {"h": "연휴 운행 (2026 공식 ✓)", "list": ["**12/31(목)**: 여름 토요일 시간표 · **21:00 이후 전면 운행 중단** — 막차 42번 20:25 · 26번 20:33 · 40번 20:40 · 24번 20:41 → 저녁 이동 · 귀가는 택시", "**1/1(금)**: 일요일 시간표 — 첫차 24번 05:11 · 42번 05:25 · 26번 05:33 · 40번 05:55 · 막차 23:31~00:10", "**공항버스 (Airport Express · Best Arctic)**: 12/31 시내 → 공항 04:40–19:15 (MOXY 19:38) · 공항 → 시내 10:20–00:20 · **1/1 시간표 미게시** → 1/1 아침은 시내버스 첫차나 택시"]}]},
      {"h": "택시", "list": [], "groups": [{"h": "부르는 법", "list": ["24시간 · 전화 / 웹 / 앱으로 호출 · 노르웨이 택시는 **출발 전에 예상 요금을 알려줘야 해요** → 타기 전에 꼭 물어보기", "**[Tromsø Taxi](https://www.tromsotaxi.no/en/bestill-taxi/)** (가장 큰 회사) — 전화 **+47 77 60 30 00** (노르웨이 번호로는 03011) · 앱 **Taxifix**: 최대 요금 미리 확정 · 영수증 앱으로", "**Din Taxi** — +47 401 02 045 (02045) · **MyTaxi Nord** — 02786", "**Uber**도 트롬쇠에서 24시간 · 면허 택시와 연결 · 앱에서 예상 요금 보고 자동 결제 · 미리 예약 가능 (보통 30일 전부터)", "💬 한국 번호 문자 인증 · 해외 카드 등록이 되는지 **출국 전에 앱에서 미리 테스트**"]}, {"h": "승강장 · 요금", "list": ["승강장: 공항 **도착장 나와서 바로 왼쪽** (출구의 예약 기계로도 호출) · 시내 [Stortorget](map:Stortorget Tromsø) · [Prostneset](map:Prostneset Tromsø) 항구 터미널 · [Jekta](map:Jekta Storsenter Tromsø) · UNN 병원", "요금: 거리 + 시간 기준, **저녁 · 주말 · 공휴일 할증** · 공항 ⇄ 시내 대략 250~400 NOK", "💬 Tromsø Taxi 요금 세부 (피클 정보): 평일 낮 기본 60 + km당 12.60 + 분당 8.70 NOK · 사전 예약 수수료 23~33 NOK · 공항 픽업 25 NOK 추가 · 예약은 30분 전까지 무료 취소"]}, {"h": "12/31 · 1/1", "list": ["**12/31 밤 · 1/1 아침**: 택시 잡기가 가장 어려운 때 — MOXY 오가는 택시는 **Taxifix · Uber로 미리 예약**"]}]},
      { h: "긴급 연락처", list: [
        "경찰 **112** · 구급차 **113** · 화재 **110**",
        "응급은 아닌 진료(당직 병원, legevakt) **116 117** · 경찰 비긴급 **02800**",
        "주노르웨이 대한민국 대사관 **+47 22 54 70 90** · 근무시간 외 긴급 **+47 902 63 544** (Inkognitogata 3, Oslo)",
        "외교부 영사콜센터 (24시간) **+82 2 3210 0404**"
      ]}
    ],
    links: [
      { k: "오로라 예보", v: "UiT 트롬쇠 오로라 예보", href: "https://site.uit.no/spaceweather/data-and-products/aurora/tromso/" },
      { k: "날씨 · 구름", v: "yr.no", href: "https://www.yr.no/en" },
      { k: "도로 상황", v: "Statens vegvesen", href: "https://www.vegvesen.no/en/?lang=en" },
      { k: "겨울 운전", v: "Visit Tromsø 도로 안내", href: "https://www.visittromso.no/travel/getting-around/road-conditions" },
      { k: "연휴 영업", v: "Tromsø 크리스마스·새해 안내", href: "https://www.tromsowinter.com/christmas/" }
    ]
  },

  /* ---------- 추천 (노션 · ChatGPT) ---------- */
  picks: {
    groups: [
      { stars: 5, title: "반드시 추천", items: [
        { name: "오로라 헌팅 투어", desc: "첫 방문이라면 가장 추천. 12/26 Wandering Owl로 예약 완료.", time: "반나절",
          imgs: ["Troms%C3%B8_Aurora,_Norway.jpg", "Nordlicht-hilles%C3%B8ya.jpg"],
          link: { label: "다니엘 투어 후기", href: "https://misdias.tistory.com/64" } },
        { name: "Fjellheisen 케이블카", desc: "트롬쇠 최고의 전망. 추천 시간 12:00 ~ 14:00 — 12~13시 설산·피오르가 가장 선명, 13~14시 블루아워에 시내 불빛까지.", time: "2~3시간",
          imgs: ["View_of_Troms%C3%B8_from_Fjelleisen_06.jpg", "Troms%C3%B8_Cable_cars_Fjellheisen_01.jpg", "Fjellheisen,_Tromsdalen,_and_Troms%C3%B8ysundet_-_Troms%C3%B8,_Norway_2023-07-08.jpg"] },
        { name: "Arctic Cathedral", desc: "케이블카와 함께 묶기 좋음. 12/31 새해 전야 오르간 콘서트로도 유명 (2026년은 매진 ✓ · 12/31 11–16 개방).", time: "30~60분",
          imgs: ["Tromsdalen_kirke_%28Ishavskatedralen%29_-_The_Arctic_Cathedral_%285557802765%29.jpg", "Arctic_Cathedral_in_Tromsoe.jpg", "Troms%C3%B8_Ishavskatedralen_Interior_01.jpg"] },
        { name: "Sommarøy · Kvaløya 드라이브", desc: "이미 일정에 포함 — 계획한 코스가 가장 좋음.", time: "하루",
          imgs: ["Sommar%C3%B8y1.jpg", "Sommaroy_panorama.jpg", "Sommar%C3%B8ybrua_depuis_l%27%C3%AEle_de_Sommar%C3%B8ya.jpg"] }
      ]},
      { stars: 4, title: "추천", items: [
        { name: "Polar Museum", desc: "북극 탐험 역사 — 아문센, 난센, 극지 생활.", time: "약 1시간",
          imgs: ["Polar_Museum_in_Troms%C3%B8_%28Jul_2019%29_1.jpg", "Polarmuseet.jpg"] },
        { name: "Polaria", desc: "북극 전시 · 수족관 · 물범 먹이주기. 날씨가 안 좋은 날 가기 좋은 실내 코스.", time: "1~2시간",
          imgs: ["Polaria_Troms%C3%B8.jpg"] },
        { name: "Mack Brewery · Ølhallen", desc: "1877년 시작된 트롬쇠 대표 양조장. 1928년 문을 연 펍 Ølhallen에서 시음.", time: "1~2시간" },
        { name: "Magic Ice Bar", desc: "관광객에게 인기 있는 얼음 바.", time: "30~40분" }
      ]},
      { stars: 4, title: "액티비티", items: [
        { name: "개썰매", desc: "트롬쇠 대표 액티비티. 다만 오로라 투어와 겹치면 피곤할 수 있음.", time: "반나절",
          imgs: ["White_huskies_dog_sledding.jpg"] },
        { name: "순록 체험", desc: "사미 문화 · 순록 먹이주기 · 전통 식사.", time: "반나절",
          imgs: ["A_man_holds_a_reindeer_with_a_sled._Winter,_Finnmarksvidda.jpg", "Sami_woman_with_white_reindeer.jpg", "Reindeer_herding.jpg"] },
        { name: "고래 투어", desc: "12월이면 가능성은 있으나 자연 드라이브 일정이 많아 우선순위 낮음." }
      ]}
    ],
    extras: [
      { k: "전망 카페", v: "Smørtorget · Risø · Raketten — 눈 오는 날 쉬기 좋음" },
      { k: "항구 산책", v: "저녁 · 블루아워 · 사진 촬영" },
      { k: "쇼핑", v: "네르스트란다 쇼핑센터 · Storgata" },
      { k: "음식", v: "Fiskekompaniet · Emma's Dream Kitchen · Bardus Bistro · Full Steam · Mathallen · 버거 Burgr · 피자 Yonas" },
      { k: "사진 포인트", v: "Tromsø Bridge · 항구 · Prestvannet · 케이블카 정상" },
      { k: "시간이 남으면", v: "Tromvik · Rekvik · Kaldfjord · Hillesøy · Brensholmen · Kattfjordeidet 드라이브" }
    ],
    summary: "현재 계획에 Fjellheisen + Arctic Cathedral + Polar Museum + Mack Brewery만 더해도 트롬쇠 핵심 볼거리는 거의 다 경험하는 일정이 됩니다."
  }
};
