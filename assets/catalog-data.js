const apps = [
  {
    "id": "sweat-expedition",
    "title": "땀방울 원정대",
    "creator": "엽쌤스쿨",
    "topics": [
      "체육"
    ],
    "desc": "학생들과 함께하는 체육 수업 활동 모음",
    "access": "웹앱",
    "tip": "체육 수업을 시작하기 전에 전자칠판에 활동 안내를 띄워 보세요.",
    "materials": [
      { "label": "처음 쓰는 선생님 1분 안내", "url": "https://physical-pi.vercel.app/guide" }
    ],
    "keys": [
      "체육 수업",
      "신체 활동",
      "준비운동",
      "비 오는 날",
      "교실 체육",
      "준비물 없이",
      "저학년 체육",
      "모둠 나누기",
      "타이머",
      "번호 뽑기",
      "사다리타기",
      "대진표",
      "심폐소생술"
    ],
    "url": "https://physical-pi.vercel.app/",
    "art": "sport",
    "icon": "⚡",
    "palette": [
      "#f4c55f",
      "#795124",
      "#af7c38"
    ],
    "tags": [
      "초등 체육",
      "교사 진행"
    ],
    "steps": [
      "활동 장소와 인원, 수업 시간을 정하세요.",
      "‘오늘 수업 시작’에서 활동을 고르세요.",
      "교실 TV나 공용 기기에 활동 안내를 띄우세요."
    ],
    "studentNote": "참여 화면에서 선생님이 안내한 모둠 비밀번호를 입력하세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    },
    "shortcuts": [
      {
        "label": "오늘 수업 시작",
        "url": "https://physical-pi.vercel.app/today"
      },
      {
        "label": "학생 수업 참여",
        "url": "https://physical-pi.vercel.app/lobby",
        "note": "모둠 비밀번호 필요",
        "student": true
      }
    ]
  },
  {
    "id": "math-studio",
    "title": "수학공작소",
    "creator": "찰떡쌤",
    "topics": [
      "수학",
      "바이브코딩"
    ],
    "desc": "수학 활동지를 전자칠판용 게임으로 바꾸는 AI 프롬프트를 만들어요.",
    "access": "웹앱 · 게임 제작 시 AI 도구 사용",
    "note": "활동지와 생성형 AI 도구를 준비하세요.",
    "tip": "복습 활동지에 맞는 게임 유형을 고르고 만든 프롬프트와 활동지를 AI에 함께 입력해 보세요.",
    "keys": [
      "수학 공작소",
      "게임 프롬프트",
      "전자칠판",
      "활동지",
      "수학 게임 만들기",
      "ChatGPT"
    ],
    "url": "https://djqanrudgns12.github.io/math-game-prompt/",
    "art": "math",
    "icon": "+ ×",
    "palette": [
      "#cbc3e5",
      "#51487f",
      "#9184b6"
    ],
    "tags": [
      "교사 준비",
      "수학 게임 제작"
    ],
    "steps": [
      "수학 활동지와 생성형 AI 도구를 준비하세요.",
      "게임 유형과 수업 조건을 고른 뒤 프롬프트를 복사하세요.",
      "활동지와 프롬프트를 생성형 AI에 함께 입력하고, 만든 게임을 수업 전에 점검하세요."
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "writing-room",
    "title": "쌤유 글방",
    "creator": "찰떡쌤",
    "topics": [
      "국어"
    ],
    "desc": "학급 글쓰기 프로젝트에 참여하고, 혼자 글을 쓸 때 도움을 받아요.",
    "access": "개별 이용 · 학급 프로젝트",
    "note": "첫 화면에서 학급 글쓰기 라운지 또는 글방 도우미를 선택하세요.",
    "tip": "학생이 떠오르는 생각을 한 문단으로 정리해 보게 하세요.",
    "keys": [
      "글쓰기",
      "글방",
      "쓰기",
      "시 쓰기",
      "일기",
      "편지 쓰기",
      "이야기 쓰기",
      "신문 기사",
      "신문 만들기",
      "감상문",
      "독후감",
      "맞춤법",
      "AI 글쓰기"
    ],
    "url": "https://write.ssamuniverse.com/",
    "art": "writing",
    "icon": "가",
    "palette": [
      "#efc3c7",
      "#853748",
      "#b8727e"
    ],
    "tags": [
      "학생 글쓰기",
      "개별·학급 활동"
    ],
    "steps": [
      "개별 글쓰기는 ‘글방 도우미’를 선택하세요.",
      "학급 프로젝트는 ‘학급 글쓰기 라운지’의 ‘접속하기’를 선택하세요.",
      "첫 사용이라면 ‘글방 사용 방법’에서 학생과 교사 이용 순서를 확인하세요."
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "fire-safety",
    "landscapeOnly": true,
    "title": "화재 탈출 넘버원",
    "creator": "엽쌤스쿨",
    "topics": [
      "실과·안전"
    ],
    "desc": "집·학교·지하철에서 화재 대피 수칙을 익히는 3D 게임",
    "access": "웹앱",
    "tip": "상황별로 대피 경로를 예상한 뒤 게임 속 선택과 비교해 보세요.",
    "keys": [
      "소방",
      "화재",
      "대피",
      "안전교육",
      "지진",
      "소화기",
      "완강기",
      "재난 대피 훈련",
      "119 신고",
      "골든벨"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Fire-Safety/",
    "art": "",
    "icon": "!",
    "palette": [
      "#eeb092",
      "#853d2e",
      "#b9745b"
    ],
    "tags": [
      "안전교육",
      "학생 활동"
    ],
    "steps": [
      "훈련 시작을 누르세요.",
      "화면의 이동과 행동 안내를 보며 대피 경로를 찾아보세요.",
      "훈련 뒤 선택한 행동과 대피 수칙을 함께 이야기하세요."
    ],
    "studentNote": "기기를 가로로 돌린 뒤 ‘훈련 시작’을 눌러 화면 안내를 따라가세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "rollin-thunder",
    "title": "롤린썬더",
    "creator": "찰떡쌤",
    "topics": [
      "학급 운영"
    ],
    "desc": "발표자를 뽑고 발표 순서를 정하는 교실 추첨 도구",
    "access": "교사 로그인",
    "note": "대기실과 게임을 사용하려면 교사 계정으로 로그인하세요.",
    "tip": "여러 모둠이 차례로 발표할 때 발표 순서를 정해 보세요.",
    "keys": [
      "롤린 썬더",
      "학생 뽑기",
      "추첨",
      "발표자",
      "발표 순서",
      "모둠 짜기",
      "청소 당번",
      "1인 1역",
      "번호 뽑기",
      "이름 뽑기",
      "짝 정하기",
      "구슬 레이스"
    ],
    "url": "https://www.rollinthunder.net/",
    "art": "sport",
    "icon": "⚡",
    "palette": [
      "#b8d1ea",
      "#365477",
      "#739bc2"
    ],
    "tags": [
      "교사 진행",
      "학생 추첨"
    ],
    "steps": [
      "교사 또는 진행자 계정으로 로그인하세요.",
      "추첨에 사용할 학생 이름 또는 별명을 입력하세요.",
      "발표자나 발표 순서를 뽑아 화면으로 함께 확인하세요."
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "math-survival",
    "title": "매쓰 서바이벌",
    "creator": "엽쌤스쿨",
    "topics": [
      "수학"
    ],
    "desc": "초등 수학 문제를 풀며 몬스터와 보스에 도전하는 게임",
    "access": "웹앱",
    "tip": "단원을 마무리할 때 학급 수준에 맞는 문제를 골라 복습에 써 보세요.",
    "keys": [
      "연산",
      "복습",
      "수학 게임",
      "분수",
      "소수",
      "구구단",
      "곱셈구구",
      "나눗셈",
      "도형",
      "그래프",
      "최대공약수",
      "비례식",
      "백분율",
      "평균"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Math-Survival/",
    "art": "math",
    "icon": "×",
    "palette": [
      "#b9d0a4",
      "#496638",
      "#879d70"
    ],
    "tags": [
      "초등 수학",
      "학생 개별 활동"
    ],
    "steps": [
      "학년과 시작 지역을 고르세요.",
      "‘모험 시작’을 눌러 수학 문제를 풀어 보세요."
    ],
    "studentNote": "선생님이 안내한 학년과 지역을 골라 모험을 시작하세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "tidy-task",
    "title": "Tidy Task",
    "creator": "찰떡쌤",
    "topics": [
      "교사 업무",
      "학급 운영"
    ],
    "desc": "일정과 메모를 관리하는 교사 업무 노트 겸 학급 툴킷",
    "access": "Windows x64 설치형",
    "note": "버튼을 누르면 GitHub의 v5.6.5 릴리스가 열려요.",
    "tip": "한 주 수업 준비와 제출 마감 일정을 한곳에 모아 보세요.",
    "keys": [
      "타이디 태스크",
      "업무 노트",
      "학급 툴킷",
      "설치",
      "타이머",
      "스톱워치",
      "점수판",
      "자리 배치",
      "발표자 뽑기",
      "학급 투표",
      "회장 선거",
      "학급 온도계",
      "급식",
      "할 일",
      "집중벨",
      "주사위",
      "학급회의"
    ],
    "url": "https://github.com/djqanrudgns12/Tidy-Task-Local/releases/tag/v5.6.5",
    "install": true,
    "installPlatforms": "Windows x64",
    "art": "writing",
    "icon": "✓",
    "palette": [
      "#d7cced",
      "#5a4b85",
      "#9a8ab8"
    ],
    "tags": [
      "교사 업무",
      "Windows x64"
    ],
    "steps": [
      "Windows x64 PC인지 확인하세요.",
      "v5.6.5 릴리스의 Assets에서 Windows x64 설치 파일을 찾으세요.",
      "설치 후 앱을 열고 일정 또는 메모를 등록하세요."
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "shookshok",
    "title": "슉쇽",
    "creator": "찰떡쌤",
    "topics": [
      "교사 업무"
    ],
    "desc": "수업 화면을 단축키로 캡처하고, 확대하거나 그 위에 바로 판서하는 도구",
    "access": "PC 설치형 · Windows 10·11 · macOS(Apple Silicon)",
    "note": "설치 후 가입 없이 사용합니다. 공식 사이트에는 찰떡쌤과 스파크쌤이 함께 표기되어 있습니다.",
    "tip": "전자칠판에서 작은 그림을 확대하고, 학생과 함께 살펴볼 부분에 바로 표시해 보세요.",
    "materials": [
      { "label": "선생님 수업 도구 안내", "url": "https://shookshok.link/guides/classroom/" }
    ],
    "keys": [
      "ShookShok",
      "슉 쇽",
      "슉슉",
      "맥",
      "MacBook",
      "Windows 10",
      "Windows 11",
      "전자칠판",
      "화면 캡처",
      "화면 녹화",
      "실시간 확대",
      "화면 판서",
      "화면에 판서하기",
      "화면에 글씨 쓰기",
      "화이트보드",
      "교실 타이머",
      "스톱워치",
      "화면 돋보기",
      "칠판",
      "PPT 판서",
      "모자이크",
      "수업 녹화"
    ],
    "url": "https://shookshok.link/",
    "install": true,
    "installPlatforms": "Windows 10·11 · macOS(Apple Silicon)",
    "installLabel": "설치 안내",
    "installUrl": "https://shookshok.link/#dl-title",
    "installOptions": [
      { "label": "Microsoft Store", "note": "Windows 10·11에서 Store로 설치하고 업데이트를 받습니다." },
      { "label": "Windows 설치 파일(.exe)", "note": "다운로드한 설치 파일을 실행해 설치합니다." },
      { "label": "Windows 휴대용(.zip)", "note": "압축을 푼 폴더에서 바로 실행합니다." },
      { "label": "macOS용(.dmg)", "note": "Apple Silicon Mac에서 내려받은 DMG를 열어 설치합니다." }
    ],
    "previewCaption": "공식 판서 예시",
    "previewDemoUrl": "https://shookshok.link/#draw-title",
    "art": "writing",
    "icon": "✎",
    "palette": [
      "#f5d2bb",
      "#362622",
      "#d7672c"
    ],
    "tags": [
      "교사 도구",
      "전자칠판 판서"
    ],
    "steps": [
      "설치 안내에서 교사 PC에 맞는 옵션을 고르세요.",
      "설치 후 단축키로 화면 캡처, 확대, 판서를 실행하세요."
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-05",
      "lastSuccessAt": "2026-12-05"
    }
  },
  {
    "id": "tidy-up",
    "title": "내가 정리하는 생활 공간",
    "creator": "찰떡쌤",
    "topics": [
      "실과·안전"
    ],
    "desc": "물건을 정리하고 먼지와 얼룩을 닦는 5학년 실과 활동",
    "access": "5학년 실과 · 웹앱",
    "note": "정리 전후 모습과 달라진 점을 살펴볼 수 있어요.",
    "tip": "정리하기 전과 뒤의 모습을 보고 왜 그 자리에 물건을 두었는지 이야기해 보세요.",
    "keys": [
      "정리 정돈과 청소 성향 검사",
      "청소",
      "실과",
      "정리정돈",
      "생활 공간 관리",
      "책상 정리",
      "사물함 정리",
      "옷장 정리"
    ],
    "url": "https://djqanrudgns12.github.io/tidy-up/",
    "art": "",
    "icon": "□",
    "palette": [
      "#f3cda6",
      "#845635",
      "#b58a60"
    ],
    "tags": [
      "5학년 실과",
      "학생 개별 활동"
    ],
    "steps": [
      "‘활동 시작’을 눌러 정리할 생활 공간을 고르세요.",
      "물건을 제자리에 두고 먼지와 얼룩을 닦으세요.",
      "정리 전후를 비교하고 달라진 점을 말해 보세요."
    ],
    "studentNote": "활동 시작을 눌러 공간을 고르세요. 원본 앱 안내에 따르면 이름과 활동 내용은 사용하는 기기에만 저장됩니다.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "escape-class",
    "title": "교실 탈출 · 사라진 우정 열쇠",
    "creator": "엽쌤스쿨",
    "topics": [
      "학급 운영"
    ],
    "desc": "초등 3~6학년 친구사랑 수업을 위한 모둠 방탈출 게임",
    "access": "3~6학년 · 모둠당 기기 1대 · 웹앱",
    "tip": "모둠에서 단서를 읽는 사람과 의견을 모으는 사람을 나눠 보세요.",
    "materials": [
      { "label": "선생님 수업 안내", "url": "https://gmlduqzhd123-lab.github.io/Escape-Class/#/teacher", "note": "40분 수업 순서" }
    ],
    "keys": [
      "협동",
      "방탈출",
      "친구사랑",
      "친구 사랑",
      "배려",
      "존중",
      "협동 게임"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Escape-Class/",
    "art": "",
    "icon": "⌘",
    "palette": [
      "#ebc6a2",
      "#81533c",
      "#bd8a72"
    ],
    "tags": [
      "3~6학년",
      "모둠 활동"
    ],
    "steps": [
      "모둠당 기기 한 대를 준비하세요.",
      "시작 화면에서 ‘새 게임’을 눌러 진행하세요.",
      "단서를 발견하면 모둠원과 이유를 설명하고 의견을 모아 보세요."
    ],
    "studentNote": "모둠당 한 대로 연습 모드에 참여하세요. 첫 화면 안내 기준 약 20~25분입니다.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "reading-forest",
    "title": "책숲 · 생각이 자라는 독서 여행",
    "creator": "엽쌤스쿨",
    "topics": [
      "국어"
    ],
    "desc": "책을 읽으며 질문을 만들고 자신의 글을 고쳐 보는 도구",
    "access": "웹앱",
    "tip": "같은 책을 읽은 친구와 각자 만든 질문을 바꾸어 이야기해 보세요.",
    "materials": [
      { "label": "선생님·학생 사용 안내", "url": "https://reading-blush-zeta.vercel.app/guide" }
    ],
    "keys": [
      "독서",
      "질문",
      "글쓰기",
      "질문 만들기",
      "고쳐쓰기",
      "편지 쓰기",
      "독서 토론",
      "독서 기록",
      "독서 미션"
    ],
    "url": "https://reading-blush-zeta.vercel.app/",
    "art": "writing",
    "icon": "책",
    "palette": [
      "#c5d5a5",
      "#50613a",
      "#84935c"
    ],
    "tags": [
      "초등 독서",
      "학생 활동"
    ],
    "steps": [
      "책장에서 읽을 책이나 독서 미션을 고르세요.",
      "읽은 내용을 바탕으로 질문을 만들고 글을 써 보세요."
    ],
    "studentNote": "선생님에게 받은 학생 아이디와 비밀번호를 입력해 내 교실로 들어가세요.",
    "shortcuts": [{
      "label": "학생 입장",
      "url": "https://reading-blush-zeta.vercel.app/hub?tab=today",
      "note": "학생 아이디와 비밀번호 필요",
      "student": true
    }],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "lesson-plan",
    "title": "지도안 대백과",
    "creator": "엽쌤스쿨",
    "topics": [
      "교사 업무"
    ],
    "desc": "학년, 교과, 단원으로 지도안을 찾아보는 수업 준비 도구",
    "access": "웹앱",
    "note": "원본에서 지도안별 열람 조건을 확인하세요.",
    "tip": "같은 단원의 지도안을 살펴보고 우리 반에 맞게 활동 순서를 조정해 보세요.",
    "keys": [
      "지도안",
      "수업 준비",
      "공개수업",
      "국어",
      "수학",
      "사회",
      "과학",
      "영어",
      "도덕",
      "음악",
      "미술",
      "체육",
      "실과",
      "통합교과",
      "유치원",
      "교수학습과정안",
      "성취기준",
      "수업 모형",
      "환경 교육",
      "통일 교육"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/lesson-plan/",
    "art": "writing",
    "icon": "≡",
    "palette": [
      "#edd8ad",
      "#7e5739",
      "#ac875d"
    ],
    "tags": [
      "교사 준비",
      "지도안 검색"
    ],
    "steps": [
      "학년·교과·단원을 선택하세요.",
      "검색 결과에서 수업 목표와 활동 순서를 살펴보세요."
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "old-game",
    "title": "엽쌤스쿨 쉬는시간 오락실 100",
    "creator": "엽쌤스쿨",
    "topics": [
      "놀이·생활"
    ],
    "desc": "추억의 미니게임 100종을 한곳에서 즐기는 오락실",
    "access": "웹앱",
    "tip": "쉬는 시간에 할 짧은 게임을 골라 즐겨 보세요.",
    "steps": [
      "‘게임 시작하기’를 누르고 ‘학습 퀴즈’나 ‘학급 도구’ 같은 갈래를 고르세요.",
      "게임 카드를 누르고 난이도가 나오면 고른 뒤 ‘게임 시작!’을 누르세요.",
      "사다리타기나 제비뽑기 같은 학급 도구는 ‘열기’를 눌러 쓰세요."
    ],
    "keys": [
      "여가용",
      "사다리타기",
      "제비뽑기",
      "룰렛",
      "번호 뽑기",
      "초성 퀴즈",
      "구구단",
      "맞춤법",
      "타자 연습",
      "속담",
      "사자성어",
      "세계 수도",
      "주사위",
      "칭찬 스티커"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/old-game/",
    "art": "",
    "icon": "◇",
    "palette": [
      "#f3cda6",
      "#845635",
      "#b58a60"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "cooking",
    "title": "요리 대백과",
    "creator": "엽쌤스쿨",
    "topics": [
      "실과·안전"
    ],
    "desc": "재료로 요리를 찾고 조리 순서를 확인하는 레시피 모음",
    "access": "웹앱",
    "note": "레시피 영상은 유튜브 영상이므로 수업 전에 재생되는지 확인하세요.",
    "tip": "실과 조리 활동 전에 모둠별로 필요한 재료와 도구를 적어 보세요.",
    "steps": [
      "첫 화면에서 ‘실과 요리 보기’를 누르고 5학년이나 6학년을 고르세요.",
      "요리를 눌러 필요한 재료와 도구를 확인하세요.",
      "‘크게 보며 단계별 요리하기’를 누르고 ‘다음 단계’로 넘기며 따라 하세요."
    ],
    "keys": [
      "수업용",
      "실과",
      "요리 실습",
      "불 없이 요리",
      "간식 만들기",
      "샌드위치",
      "주먹밥",
      "밥 짓기",
      "떡볶이",
      "식단 짜기",
      "알레르기",
      "활동지"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/cooking-/",
    "art": "",
    "icon": "□",
    "palette": [
      "#eeb092",
      "#853d2e",
      "#b9745b"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "ysk-food",
    "title": "전국 맛집 지도",
    "creator": "엽쌤스쿨",
    "topics": [
      "놀이·생활",
      "교사 업무"
    ],
    "desc": "전국 맛집을 지도에서 찾아 식사 장소를 살펴보는 도구",
    "access": "웹앱",
    "note": "휴대전화에서는 ‘학교’를 눌러 조건을 넣고, 식당 이름을 눌러 상세 정보를 보세요.",
    "tip": "현장체험학습 동선 근처에서 단체 식사 후보를 찾아보세요.",
    "steps": [
      "첫 화면에서 ‘현장체험·수학여행’을 누르세요.",
      "지역을 고르고 ‘학생·선수’ 수, ‘1인 예산’, ‘단체석’ 같은 조건을 넣으세요.",
      "후보 식당의 ‘단체·상세’를 눌러 살펴보고, 예약은 전화로 확인하세요."
    ],
    "keys": [
      "여가용",
      "현장체험학습",
      "수학여행",
      "단체 식사",
      "선수단 식사",
      "식당",
      "착한가격"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/YSK-food/",
    "art": "",
    "icon": "◇",
    "palette": [
      "#f3cda6",
      "#845635",
      "#b58a60"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "acapella",
    "title": "우리 함께 아카펠라",
    "creator": "엽쌤스쿨",
    "topics": [
      "음악"
    ],
    "desc": "파트별로 녹음하고 반복하며 아카펠라를 만드는 도구",
    "access": "녹음 시 마이크 필요",
    "note": "파트 녹음에 사용할 마이크와 브라우저 권한을 확인하세요.",
    "tip": "모둠마다 한 파트를 녹음한 뒤 서로의 소리를 들어 보세요.",
    "keys": [
      "수업용",
      "화음",
      "음악 녹음",
      "보컬 퍼커션",
      "음정 연습",
      "계이름",
      "메트로놈",
      "박자"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Acapella/",
    "art": "",
    "icon": "♫",
    "palette": [
      "#b8d1ea",
      "#365477",
      "#739bc2"
    ],
    "tags": [
      "음악",
      "교사 진행·모둠 활동"
    ],
    "steps": [
      "파트별 예시를 듣고 학생들과 따라 해 보세요.",
      "녹음 활동 전 브라우저 마이크 권한을 확인하세요.",
      "한 파트씩 녹음한 뒤 함께 들어 보세요."
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "asian-game",
    "title": "엽쌤의 아시안게임 체육 수업",
    "creator": "엽쌤스쿨",
    "topics": [
      "체육"
    ],
    "desc": "아시안게임 종목을 학교 체육 활동으로 바꾼 수업 도구",
    "access": "웹앱",
    "note": "종목마다 준비물이 다르니 수업 전에 확인하세요.",
    "tip": "교실, 강당, 운동장 중 어디서 할지 정한 뒤 공간에 맞는 종목을 골라 보세요.",
    "steps": [
      "‘수업 시작하기’를 누르고 장소에 맞는 종목을 고르세요.",
      "규칙을 확인하고 ‘팀·역할’에서 ‘팀·역할 섞기’를 누르세요.",
      "‘경기’를 누르고 팀별 점수나 도착 시간을 기록하세요."
    ],
    "keys": [
      "수업용",
      "양궁",
      "배드민턴",
      "태권도",
      "축구",
      "농구",
      "교실 체육",
      "강당 체육",
      "점수판",
      "팀 나누기",
      "준비운동"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Asian-Game/",
    "art": "sport",
    "icon": "⚡",
    "palette": [
      "#f4c55f",
      "#795124",
      "#af7c38"
    ],
    "tags": [
      "초등 체육",
      "교사 진행"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "history",
    "title": "역사 탐험 퀘스트",
    "creator": "엽쌤스쿨",
    "topics": [
      "사회"
    ],
    "desc": "유물 탐정과 역사 퀘스트로 배우는 초등 5학년 사회",
    "access": "웹앱",
    "tip": "유물의 쓰임을 먼저 추측하고 퀘스트에서 얻은 단서와 비교해 보세요.",
    "materials": [
      { "label": "선생님 안내", "url": "https://gmlduqzhd123-lab.github.io/History/#classroom" }
    ],
    "keys": [
      "수업용",
      "한국사",
      "고조선",
      "통일신라",
      "발해",
      "임진왜란",
      "개항",
      "일제 강점기",
      "3·1 운동",
      "독립운동",
      "6·25 전쟁",
      "역사 인물",
      "세종대왕",
      "연표",
      "구석기 시대",
      "신석기 시대",
      "청동기 시대",
      "삼국 시대",
      "고려 시대",
      "조선 시대"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/History/",
    "art": "",
    "icon": "◈",
    "palette": [
      "#edd8ad",
      "#7e5739",
      "#ac875d"
    ],
    "tags": [
      "5학년 사회",
      "학생 개별 활동"
    ],
    "steps": [
      "‘새 탐험가로 시작하기’를 선택하세요.",
      "학습할 시대를 고르고 유물과 이야기 카드를 살펴보세요.",
      "개념 문제를 풀고 배운 내용을 한 줄로 정리하세요."
    ],
    "studentNote": "새로 시작하거나, 저장해 둔 이어하기 코드로 들어가세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "translation",
    "title": "다국어 수업자료 변환기",
    "creator": "엽쌤스쿨",
    "topics": [
      "교사 업무"
    ],
    "desc": "한국어 수업 자료를 여러 언어로 바꾸는 교사 도구",
    "access": "웹앱",
    "note": "예전 .hwp·.ppt는 .hwpx·.pptx로 저장하고, 번역은 PC 크롬에서 하세요.",
    "tip": "가정과 공유할 수업 자료를 번역하고 표현과 문서 서식을 확인하세요.",
    "steps": [
      "먼저 ‘과학 PPTX 예시 열기’를 눌러 번역 결과 화면을 살펴보세요.",
      "‘파일 올리기’로 돌아가 언어를 고르고 ‘내 컴퓨터에서 파일 선택하기’를 누르세요.",
      "번역문을 원문과 비교해 고친 뒤 ‘여기서 바로 파일 다운로드’를 누르세요."
    ],
    "keys": [
      "수업용",
      "번역기",
      "베트남어",
      "중국어",
      "러시아어",
      "알림장 번역",
      "가정통신문 번역",
      "PPT 번역",
      "회화 카드"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Translation/",
    "art": "writing",
    "icon": "≡",
    "palette": [
      "#d7cced",
      "#5a4b85",
      "#9a8ab8"
    ],
    "tags": [
      "교사 준비",
      "수업 자료 번역"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "halloween",
    "title": "신나는 할로윈 안전 놀이터",
    "creator": "엽쌤스쿨",
    "topics": [
      "실과·안전"
    ],
    "desc": "할로윈 문화와 안전 수칙을 놀이로 배우는 계기교육 앱",
    "access": "웹앱",
    "tip": "활동을 마친 뒤 학생들이 지켜야 할 안전 약속을 짧게 정리해 보세요.",
    "steps": [
      "학년과 상황 주제를 고르고 ‘처음부터 시작하기’를 누르세요.",
      "‘다음 카드’를 눌러 이야기 카드 여섯 장을 함께 읽으세요.",
      "‘메뉴·도구’에서 ‘길안전’을 열고 안전한 행동을 고르세요."
    ],
    "keys": [
      "수업용",
      "인파 안전",
      "다중밀집",
      "현장체험학습 안전",
      "수학여행 안전",
      "축제 안전",
      "창체",
      "잭오랜턴"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Halloween/",
    "art": "",
    "icon": "□",
    "palette": [
      "#eeb092",
      "#853d2e",
      "#b9745b"
    ],
    "tags": [
      "초등 안전교육",
      "계기교육"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "heart-connecting",
    "title": "마음잇기 AI",
    "creator": "엽쌤스쿨",
    "topics": [
      "학급 운영"
    ],
    "desc": "초등 고학년이 감정 표현과 친구 갈등 해결을 연습하는 도구",
    "access": "웹앱",
    "tip": "가상의 갈등 상황에서 상대에게 마음을 전하는 문장을 만들어 보세요.",
    "steps": [
      "‘1분 첫 연습 바로 시작하기’를 누르고 상황을 읽으세요.",
      "‘다음: 좋은 말 고르기’를 누르고 더 좋은 말을 고르세요.",
      "‘다음: 내 말 만들기’에서 마음과 바라는 점을 골라 문장을 만드세요."
    ],
    "keys": [
      "수업용",
      "나 전달법",
      "사회정서학습",
      "공감",
      "단톡방",
      "따돌림",
      "사과하기",
      "모둠 갈등",
      "역할극"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Heart-Connecting/",
    "art": "",
    "icon": "✦",
    "palette": [
      "#b7d5be",
      "#3d6e52",
      "#7ca885"
    ],
    "tags": [
      "초등 고학년",
      "감정 표현 연습"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "thinking",
    "title": "생각의 갈림길 AI",
    "creator": "엽쌤스쿨",
    "topics": [
      "수학"
    ],
    "desc": "단위분수 비교에서 나타나는 오개념을 살피고 탐구를 돕는 도구",
    "access": "개발판",
    "note": "개발판이므로 수업에서 사용할 흐름을 먼저 열어 보세요.",
    "tip": "서로 다른 답을 고른 이유를 듣고 분수 그림으로 설명하게 해 보세요.",
    "steps": [
      "‘초코바 나누기’를 누르고 답을 고른 뒤 그 이유도 고르세요.",
      "‘직접 실험하러 가기’에서 두 분수 조각을 포개어 비교하세요.",
      "‘내 생각 다시 점검하기’를 누르고 두 문제의 답을 고르세요."
    ],
    "keys": [
      "수업용",
      "분수 크기 비교",
      "등분",
      "분모",
      "수직선"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Thinking/",
    "art": "math",
    "icon": "+ ×",
    "palette": [
      "#cbc3e5",
      "#51487f",
      "#9184b6"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "vibe-for-u",
    "title": "뚝딱 바이브 공작소",
    "creator": "엽쌤스쿨",
    "topics": [
      "바이브코딩"
    ],
    "desc": "12개 미션으로 바이브코딩의 요청, 실행, 수정 과정을 체험하는 앱",
    "access": "웹앱 · 학생 모드 가입 없이 시작",
    "tip": "미션 결과를 보고 학생 각자가 수정할 요청을 한 문장으로 다시 써 보세요.",
    "materials": [
      { "label": "교사용 안내서", "url": "https://gmlduqzhd123-lab.github.io/Vibe-for-U/materials/teacher-guide.pdf", "note": "PDF" },
      { "label": "학생 활동지", "url": "https://gmlduqzhd123-lab.github.io/Vibe-for-U/materials/student-worksheets.pdf", "note": "PDF" }
    ],
    "keys": [
      "수업용",
      "버그 찾기",
      "퀴즈 앱 만들기",
      "조건과 반복",
      "코딩 활동지",
      "AI 수업"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Vibe-for-U/",
    "art": "math",
    "icon": "〈〉",
    "palette": [
      "#b9d0a4",
      "#496638",
      "#879d70"
    ],
    "tags": [
      "코딩 입문",
      "학생·교사 선택"
    ],
    "steps": [
      "처음 방문하면 나오는 인사 화면에서 ‘건너뛰기’를 누르세요.",
      "학생은 ‘학생으로 시작’, 교사는 ‘교사로 시작’을 선택하세요.",
      "학생은 체험에서 퀴즈를 바꿔 보고, 교사는 준비 화면에서 수업 자료를 확인하세요."
    ],
    "studentNote": "처음이면 ‘건너뛰기’를 누른 뒤 ‘학생으로 시작’에서 체험을 시작하세요. 시작 화면에 가입 없이 이용한다고 안내되어 있습니다.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "runrun",
    "title": "달리기 뽑기",
    "creator": "엽쌤스쿨",
    "topics": [
      "학급 운영"
    ],
    "desc": "이름을 입력하고 달리기 경주로 발표자나 순서를 뽑는 도구",
    "access": "웹앱",
    "tip": "정해진 모둠 이름을 입력하고 발표 순서를 함께 확인하세요.",
    "steps": [
      "‘당첨자 뽑기’나 ‘순서만 뽑기’를 고르고, 당첨자를 뽑을 때는 ‘뽑을 인원’도 정하세요.",
      "이름을 한 줄에 한 명씩 쓰거나, 끝 번호를 넣고 ‘번호 채우기’를 누르세요.",
      "‘출발!’을 누르고 경주가 끝나면 결과를 함께 확인하세요."
    ],
    "keys": [
      "수업용",
      "번호 뽑기",
      "이름 뽑기",
      "당첨자",
      "순서 정하기"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/RunRun/",
    "art": "",
    "icon": "✦",
    "palette": [
      "#b7d5be",
      "#3d6e52",
      "#7ca885"
    ],
    "tags": [
      "교사 진행",
      "발표 순서 추첨"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "bingo",
    "title": "빙고 땅따먹기 퀴즈",
    "creator": "엽쌤스쿨",
    "topics": [
      "학급 운영"
    ],
    "desc": "문제를 맞히고 5×5 빙고판을 차지하는 팀 대항 퀴즈",
    "access": "웹앱",
    "tip": "단원 복습 문제를 놓고 모둠별로 한 번씩 답할 기회를 주세요.",
    "steps": [
      "‘팀 대결 (교실용)’을 누르고 팀 수와 문제 세트를 고르세요.",
      "‘게임 시작!’을 누른 뒤 차례가 된 팀이 숫자 칸을 고르세요.",
      "보기가 있으면 답을 누르고, 없으면 답을 말한 뒤 ‘정답 보기’를 누르세요."
    ],
    "keys": [
      "수업용",
      "국어",
      "수학",
      "사회",
      "과학",
      "영어",
      "한국사",
      "구구단",
      "맞춤법",
      "속담",
      "영단어",
      "생활 안전",
      "문제 만들기"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Bingo/",
    "art": "",
    "icon": "✦",
    "palette": [
      "#b7d5be",
      "#3d6e52",
      "#7ca885"
    ],
    "tags": [
      "교사 진행",
      "모둠 퀴즈"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "code-cart",
    "title": "코드 카트 레이서",
    "creator": "엽쌤스쿨",
    "topics": [
      "바이브코딩"
    ],
    "desc": "카트를 움직이는 블록 명령으로 순차·반복·선택을 익히는 게임",
    "access": "웹앱",
    "tip": "명령을 실행하기 전에 카트가 지나갈 경로를 먼저 예상해 보세요.",
    "keys": [
      "수업용",
      "블록 코딩",
      "디버깅",
      "실과",
      "코스 만들기",
      "코딩 활동지"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Code-Cart/",
    "art": "math",
    "icon": "〈〉",
    "palette": [
      "#b9d0a4",
      "#496638",
      "#879d70"
    ],
    "tags": [
      "알고리즘",
      "학생 개별 활동"
    ],
    "steps": [
      "레이서를 고르고 ‘출발하기’를 누르세요.",
      "블록을 배치해 움직임의 순서를 정하세요.",
      "예상한 경로와 실행 결과를 비교하세요."
    ],
    "studentNote": "레이서를 선택한 뒤 블록 명령으로 카트를 움직여 보세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "math-marvel",
    "title": "수학 마블",
    "creator": "엽쌤스쿨",
    "topics": [
      "수학"
    ],
    "desc": "세계 여행을 하며 문제를 푸는 초등 수학 보드게임",
    "access": "웹앱",
    "tip": "모둠별로 문제 풀이 이유를 설명하고 다음 칸으로 이동해 보세요.",
    "steps": [
      "‘게임 시작’을 누르고 팀 수와 학년, 라운드를 고르세요.",
      "‘출발!’을 누른 뒤 차례가 된 팀이 ‘굴리기’를 누르세요.",
      "도시에서 문제를 맞히면 ‘확인’을 누르고 ‘살게요!’로 땅을 사세요."
    ],
    "keys": [
      "수업용",
      "분수",
      "소수",
      "사칙연산",
      "구구단",
      "도형",
      "시계 보기",
      "단위 환산",
      "넓이",
      "수학 퀴즈",
      "모둠 대항"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Math-Marvel/",
    "art": "math",
    "icon": "+ ×",
    "palette": [
      "#cbc3e5",
      "#51487f",
      "#9184b6"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "everything-class",
    "title": "초등 수업 대백과",
    "creator": "엽쌤스쿨",
    "topics": [
      "교사 업무"
    ],
    "desc": "학년과 교과, 학기에 맞춰 수업 영상을 찾는 자료실",
    "access": "웹앱",
    "note": "YouTube 영상이라 광고가 먼저 나올 수 있으니 수업 전에 재생해 보세요.",
    "tip": "다음 차시의 도입 자료로 쓸 짧은 영상을 찾아보세요.",
    "steps": [
      "검색창에 단원명을 쓰고 ‘검색’을 누르거나 학년과 교과를 고르세요.",
      "영상 그림을 누르면 바로 재생되니 수업 전에 내용을 확인하세요.",
      "‘꾸러미에 넣기’로 모은 영상은 ‘내 수업 영상함’의 ‘수업 꾸러미’에서 여세요."
    ],
    "keys": [
      "수업용",
      "과학",
      "영어",
      "국어",
      "수학",
      "사회",
      "도덕",
      "음악",
      "미술",
      "체육",
      "실과",
      "통합교과",
      "계기교육",
      "분수",
      "줄넘기",
      "리코더",
      "독도",
      "새 학기",
      "자기소개",
      "학급회의",
      "진로 교육",
      "환경 교육",
      "기후 변화",
      "통일 교육",
      "세계지도",
      "방학"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Everything-Class/",
    "art": "writing",
    "icon": "≡",
    "palette": [
      "#d7cced",
      "#5a4b85",
      "#9a8ab8"
    ],
    "tags": [
      "교사 준비",
      "수업 영상 검색"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "for-teacher",
    "title": "교직백서 1000",
    "creator": "엽쌤스쿨",
    "topics": [
      "교사 업무",
      "학급 운영"
    ],
    "desc": "교직 용어, 업무 안내, 시간표와 자리 배치 등을 모은 도구",
    "access": "웹앱",
    "tip": "새 학기 업무를 준비하며 필요한 용어와 자리 배치 기능을 찾아보세요.",
    "steps": [
      "첫 화면 검색창에 궁금한 일을 쓰고 ‘검색’을 누르세요.",
      "안내장이나 품의서는 첫 화면 ‘문서 양식’에서 골라 빈칸을 채우세요.",
      "수업 중에는 첫 화면 ‘스마트 타이머’로 남은 시간을 크게 띄우세요."
    ],
    "keys": [
      "업무용",
      "타이머",
      "랜덤 뽑기",
      "생기부",
      "가정통신문",
      "알림장",
      "품의서",
      "학교폭력",
      "학부모 상담",
      "상담 기록",
      "병가",
      "현장체험학습",
      "신규 교사",
      "교권",
      "행동특성 및 종합의견",
      "새 학기 준비",
      "3월",
      "학급 규칙",
      "학급회의"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/For-Teacher/",
    "art": "writing",
    "icon": "≡",
    "palette": [
      "#d7cced",
      "#5a4b85",
      "#9a8ab8"
    ],
    "tags": [
      "교사 업무"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "nicehelperys",
    "title": "담임노트",
    "creator": "엽쌤스쿨",
    "topics": [
      "교사 업무"
    ],
    "desc": "학생 관찰 기록과 학기말 종합의견 정리를 돕는 담임 업무 도구",
    "access": "웹앱",
    "note": "체험판이므로 실제 학생 이름이나 개인정보는 입력하지 마세요.",
    "tip": "관찰 내용을 구체적 행동과 연결해 종합의견 초안을 정리해 보세요.",
    "steps": [
      "‘관찰 기록 추가’를 눌러 입력 칸을 살펴본 뒤 ‘취소’로 닫으세요.",
      "‘문장 작성·검토’에서 가상 학생 ‘윤보라’를 골라 관찰 근거를 보세요.",
      "‘선택한 관찰 원문 모으기’를 누르고 모인 문장을 다듬으세요."
    ],
    "keys": [
      "업무용",
      "나이스",
      "NEIS",
      "행특",
      "관찰 기록",
      "관찰 노트",
      "학사일정",
      "학급 명부",
      "바이트 계산",
      "행동특성 및 종합의견"
    ],
    "url": "https://nicehelperys.vercel.app/",
    "art": "writing",
    "icon": "≡",
    "palette": [
      "#d7cced",
      "#5a4b85",
      "#9a8ab8"
    ],
    "tags": [
      "담임교사 업무"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "padlet",
    "title": "엽쌤의 패들렛 정리함",
    "creator": "엽쌤스쿨",
    "topics": [
      "교사 업무"
    ],
    "desc": "패들렛 게시물과 첨부 자료를 모아 정리하고 저장하는 도구",
    "access": "웹앱",
    "note": "저장한 문서에 학생 이름이 그대로 들어가니 공유 전에 확인하세요.",
    "tip": "수업이 끝난 게시판의 자료를 주제별로 정리해 보세요.",
    "steps": [
      "‘예시 자료로 1초 체험하기’를 눌러 정리된 화면을 먼저 보세요.",
      "패들렛의 공유 메뉴에서 게시물을 엑셀이나 CSV로 내보내세요.",
      "‘처음으로 (리셋)’을 누르고 ‘엑셀 · CSV 파일 찾아보기’로 올리세요."
    ],
    "keys": [
      "업무용",
      "문집",
      "포트폴리오",
      "제출 현황",
      "보드 합치기",
      "패들렛 백업",
      "아카이브",
      "PDF 저장"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/padlet/",
    "art": "writing",
    "icon": "≡",
    "palette": [
      "#d7cced",
      "#5a4b85",
      "#9a8ab8"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "hwp",
    "title": "한글 마감실",
    "creator": "엽쌤스쿨",
    "topics": [
      "교사 업무"
    ],
    "desc": "줄글과 HWPX 자료로 연구 보고서 초안 작업을 돕는 도구",
    "access": "시험판",
    "note": "HWP 파일은 바로 열 수 없으니 한글에서 HWPX로 저장해 오세요.",
    "tip": "연구대회 보고서의 초안을 정리하고 제목과 문단 구성을 살펴보세요.",
    "steps": [
      "‘예시 문서로 체험’을 눌러 초안 만드는 화면을 먼저 보세요.",
      "내 글은 ‘글 붙여넣기’에 넣고 ‘이 글로 시작하기’를 누르세요.",
      "대회와 연구 제목을 정하고 ‘초안 만들기’를 누르세요."
    ],
    "materials": [
      { "label": "지원 범위와 대회별 작성 기준", "url": "https://gmlduqzhd123-lab.github.io/Hwp/#/help" }
    ],
    "keys": [
      "업무용",
      "연구대회",
      "수업혁신사례연구대회",
      "현장교육연구대회",
      "디지털교육연구대회",
      "교육자료전",
      "논문",
      "보고서 서식"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Hwp/",
    "art": "writing",
    "icon": "≡",
    "palette": [
      "#d7cced",
      "#5a4b85",
      "#9a8ab8"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "making-film",
    "title": "엽쌤스쿨 영상제작기",
    "creator": "엽쌤스쿨",
    "topics": [
      "교사 업무",
      "바이브코딩"
    ],
    "desc": "웹앱 화면을 활용해 소개 영상 콘티와 자막을 만드는 도구",
    "access": "웹앱",
    "note": "결과물은 MP4가 아니라 HTML 파일이니 재생할 곳을 확인하세요.",
    "tip": "교원 연수에서 소개할 앱의 핵심 장면을 골라 영상 흐름을 짜 보세요.",
    "steps": [
      "첫 안내 창을 닫고 ‘샘플 열기’로 완성된 예시를 재생해 보세요.",
      "‘내 프로젝트’로 돌아가 ‘내 웹앱 영상 만들기’에서 이름을 넣으세요.",
      "‘다음’을 눌러 기능, 화면 사진, 스타일을 정하고 ‘영상 구성 만들기’를 누르세요."
    ],
    "keys": [
      "업무용",
      "영상 만들기",
      "홍보 영상",
      "앱 소개 영상",
      "내레이션"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Making-Film/",
    "art": "writing",
    "icon": "≡",
    "palette": [
      "#d7cced",
      "#5a4b85",
      "#9a8ab8"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "class-acave",
    "title": "수업서랍",
    "creator": "엽쌤스쿨",
    "topics": [
      "교사 업무"
    ],
    "desc": "6학년 수업과 업무 자료를 모아 검색하고 정리하는 공간",
    "access": "초대받은 교사 전용",
    "inviteOnly": true,
    "note": "초대받은 교사가 원본에서 이용합니다.",
    "tip": "단원별 수업 자료를 모음으로 만들어 공동 준비에 활용하세요.",
    "keys": [
      "업무용",
      "자료 아카이브",
      "학급 업무",
      "수업 아이디어"
    ],
    "url": "https://class-acave.vercel.app/",
    "art": "writing",
    "icon": "≡",
    "palette": [
      "#d7cced",
      "#5a4b85",
      "#9a8ab8"
    ],
    "tags": [
      "6학년 교사",
      "초대 전용"
    ],
    "steps": [
      "초대받은 이메일을 입력하세요.",
      "이메일로 받은 로그인 링크를 열어 자료실로 이동하세요."
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "teacher-game",
    "title": "건물주가 되고 싶은 선생님",
    "creator": "엽쌤스쿨",
    "topics": [
      "놀이·생활"
    ],
    "desc": "교사 일상을 소재로 한 생활 시뮬레이션 게임",
    "access": "웹앱",
    "note": "실제 회사 이름이 나오니 필요하면 ‘가상 종목명 사용’도 켜세요.",
    "tip": "5~6학년 금융교육 시간에 모의 투자를 해 보고, 돈을 쓰고 모은 이유를 이야기해 보세요.",
    "steps": [
      "학생과 쓸 때는 ‘선생님 수업 설정’에서 ‘수업 모드’를 켜세요.",
      "난이도를 고르고 ‘남교사’나 ‘여교사’를 눌러 시작하세요.",
      "선생님을 톡톡 눌러 돈을 모으고 ‘업무’와 ‘자산’에서 쓸 곳을 고르세요."
    ],
    "materials": [
      { "label": "지도안·활동지", "url": "https://gmlduqzhd123-lab.github.io/teacher-game/%EC%88%98%EC%97%85%EC%9E%90%EB%A3%8C/%EA%B1%B4%EB%AC%BC%EC%A3%BC%EC%84%A0%EC%83%9D%EB%8B%98_%EA%B8%88%EC%9C%B5%EA%B5%90%EC%9C%A1_%EC%A7%80%EB%8F%84%EC%95%88_%ED%99%9C%EB%8F%99%EC%A7%80.docx", "note": "Word · 초등 5~6학년 2차시" }
    ],
    "keys": [
      "여가용",
      "경제 교육",
      "금융 교육",
      "모의 투자",
      "주식",
      "부동산",
      "금융교육 지도안",
      "활동지"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/teacher-game/",
    "art": "",
    "icon": "◇",
    "palette": [
      "#f3cda6",
      "#845635",
      "#b58a60"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "destiny",
    "title": "별빛 나침반",
    "creator": "엽쌤스쿨",
    "topics": [
      "놀이·생활"
    ],
    "desc": "별빛을 주제로 성향 카드와 우정 케미를 보는 여가용 앱",
    "access": "웹앱",
    "note": "공용 기기에서는 ‘다음에도 바로 볼 수 있게 기억하기’를 끄세요.",
    "tip": "예시 정보로 카드가 어떻게 나오는지 살펴보세요.",
    "steps": [
      "이름 칸에 별명을 쓰고 생년월일과 성별을 넣으세요.",
      "MBTI 네 칸을 고르세요. 모르면 ‘4문항으로 찾아보기’를 누르세요.",
      "‘나의 별빛 나침반 열기’를 누르고 ‘기질’과 ‘우정케미’를 살펴보세요."
    ],
    "keys": [
      "여가용",
      "MBTI",
      "자기이해",
      "모둠 편성",
      "24절기",
      "아이스브레이킹"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/destiny/",
    "art": "",
    "icon": "◇",
    "palette": [
      "#f3cda6",
      "#845635",
      "#b58a60"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "hand-free-game",
    "title": "4시 40분의 용사",
    "creator": "엽쌤스쿨",
    "topics": [
      "놀이·생활"
    ],
    "desc": "선생님 캐릭터가 교실 몬스터와 싸우는 방치형 RPG",
    "access": "웹앱",
    "tip": "캐릭터의 자동 전투와 성장 흐름을 살펴보세요.",
    "steps": [
      "‘남교사’나 ‘여교사’를 고르고 ‘모험 시작하기’를 누르세요.",
      "전투는 자동으로 이어져요. 교실 화면을 길게 누르면 직접 공격도 할 수 있어요.",
      "골드가 모이면 ‘성장’에서 ‘분필 마법’ 같은 능력을 강화하세요."
    ],
    "keys": [
      "여가용",
      "키우기 게임",
      "자동 전투",
      "보스전"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Hand-Free-Game/",
    "art": "",
    "icon": "◇",
    "palette": [
      "#f3cda6",
      "#845635",
      "#b58a60"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "worms",
    "landscapeOnly": true,
    "title": "조준! 각도왕",
    "creator": "엽쌤스쿨",
    "topics": [
      "수학",
      "놀이·생활"
    ],
    "desc": "각도와 바람을 고려해 목표를 맞히는 턴제 학습 게임",
    "access": "웹앱",
    "tip": "첫 시도의 각도를 기록하고 다음 시도에서 바꾼 이유를 말해 보세요.",
    "steps": [
      "‘수업·공유·설정’을 열고 ‘각도 알아보기’를 누르세요.",
      "예상을 고르고 ‘첫 발 준비’와 ‘발사’로 30°와 60°를 쏘아 비교하세요.",
      "‘시작 화면’으로 돌아가 ‘둘이 대전’이나 ‘컴퓨터와 대전’을 고르세요."
    ],
    "keys": [
      "여가용",
      "각도 어림",
      "대포 게임",
      "짝 활동",
      "둘이 대전"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Worms/",
    "art": "math",
    "icon": "+ ×",
    "palette": [
      "#cbc3e5",
      "#51487f",
      "#9184b6"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "odyssey-run",
    "title": "오디세이 런: 이타카로!",
    "creator": "엽쌤스쿨",
    "topics": [
      "놀이·생활"
    ],
    "desc": "오디세우스가 섬을 지나 고향으로 향하는 2D 달리기 게임",
    "access": "웹앱",
    "tip": "신화 이야기를 소개한 뒤 게임 속 여정과 연결해 보세요.",
    "steps": [
      "‘항해 시작’, ‘연습 항해 시작’, ‘출발’을 차례로 눌러 조작을 익히세요.",
      "연습 뒤 ‘시작 화면’, ‘항해 시작’을 누르고 ‘출항의 해변’을 고르세요.",
      "‘이 섬 달리기’를 누르고 ‘점프’와 ‘숙이기’로 장애물을 피하세요."
    ],
    "keys": [
      "여가용",
      "그리스 신화",
      "신화 퀴즈",
      "오디세이아",
      "트로이 목마",
      "독해",
      "점프 게임",
      "활동지"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Odyssey-Run/",
    "art": "",
    "icon": "◇",
    "palette": [
      "#f3cda6",
      "#845635",
      "#b58a60"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "life-photo",
    "title": "상상네컷",
    "creator": "엽쌤스쿨",
    "topics": [
      "미술",
      "놀이·생활"
    ],
    "desc": "사진 인물을 스티커로 꾸미는 네컷 포토부스",
    "access": "웹앱",
    "note": "카메라가 있는 기기가 필요하고, 없으면 ‘사진 불러오기’를 쓰세요.",
    "tip": "사용할 수 있는 예시 사진으로 주제에 맞는 네 컷을 구성해 보세요.",
    "steps": [
      "‘사진 없이 먼저 체험’으로 살펴본 뒤 ‘실제 촬영 시작’을 누르세요.",
      "배경을 고르고 ‘카메라 켜기’를 눌러 카메라 사용을 허용하세요.",
      "‘3초 후 촬영’으로 찍고 ‘이 사진으로 꾸미기’를 누르세요."
    ],
    "keys": [
      "여가용",
      "졸업 사진",
      "단체 사진",
      "운동회 사진",
      "배경 합성",
      "학급 행사",
      "사진 인쇄"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Life-Photo/",
    "art": "art",
    "icon": "◈",
    "palette": [
      "#b7d5be",
      "#3d6e52",
      "#7ca885"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "acapella-maker",
    "title": "AcaScore AI",
    "creator": "엽쌤스쿨",
    "topics": [
      "음악"
    ],
    "desc": "오디오의 빠르기와 조성, 음정을 살피는 아카펠라 작업 도구",
    "access": "음표 초안 시험판",
    "note": "초안에는 틀린 음표가 있을 수 있고, 받은 파일은 NoteWorthy Composer에서 열어야 합니다.",
    "tip": "합창 연습곡의 빠르기와 시작음을 점검할 때 활용해 보세요.",
    "steps": [
      "10분 이내의 WAV나 MP3 음악 파일을 준비하세요.",
      "‘파일 선택’을 눌러 준비한 음악 파일을 고르세요.",
      "‘음표 정리’에서 단위를 고르고 ‘악보 초안 만들기’를 누르세요.",
      "빠르기와 조성은 ‘고급 편집’을 눌러 확인하세요."
    ],
    "keys": [
      "채보",
      "자동 채보",
      "기타",
      "악보",
      "악보 만들기",
      "음표",
      "음악 파일 분석",
      "BPM",
      "성부"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Acapella-maker/",
    "art": "",
    "icon": "♫",
    "palette": [
      "#b8d1ea",
      "#365477",
      "#739bc2"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "ysschool",
    "title": "엽쌤스쿨 홈페이지",
    "creator": "엽쌤스쿨",
    "topics": [
      "기타"
    ],
    "desc": "엽쌤스쿨의 수업 자료, 연구대회 포트폴리오, 블로그를 모은 홈페이지",
    "access": "홈페이지",
    "note": "자료는 패들렛 새 창으로 열리니 제목과 맞는 자료인지 확인하세요.",
    "tip": "교원 연수나 수업 준비에 참고할 자료를 둘러보세요.",
    "steps": [
      "‘수업·학습 자료’에서 ‘엽쌤 제작 수업 자료’를 누르세요.",
      "과목이나 학년을 고르고 ‘열람·다운로드’로 자료를 여세요.",
      "게임은 첫 화면 ‘100종 배움게임’에서 골라 ‘체험하기’를 누르세요."
    ],
    "keys": [
      "기타",
      "지도안",
      "공개수업",
      "활동지",
      "토론",
      "배움게임",
      "교사 연수",
      "에듀테크",
      "AI 프롬프트"
    ],
    "url": "https://ysschool.vercel.app/",
    "art": "",
    "icon": "＋",
    "palette": [
      "#efc3c7",
      "#853748",
      "#b8727e"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22"
    }
  },
  {
    "id": "volleyball",
    "title": "우리 모두 배구왕",
    "creator": "엽쌤스쿨",
    "topics": [
      "체육"
    ],
    "desc": "배구 기초 기술과 포지션을 영상과 퀴즈로 살펴보는 도구",
    "access": "웹앱",
    "note": "용어와 규칙은 교사 동호회용 9인제 배구를 기준으로 합니다.",
    "tip": "경기 전에 포지션과 기술 용어를 확인해 보세요.",
    "steps": [
      "‘배구 처음 배우기’를 눌러 용어와 규칙을 살펴보세요.",
      "같은 화면의 ‘배구 퀴즈’에서 답을 고르고 ‘정답 확인’을 누르세요.",
      "위쪽 메뉴 ‘배구 기술 교실’에서 기술을 골라 동작과 영상을 보세요."
    ],
    "keys": [
      "기타",
      "서브",
      "리시브",
      "언더핸드 패스",
      "오버핸드 패스",
      "스파이크",
      "블로킹",
      "배구 규칙",
      "9인제 배구",
      "교사 배구"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Volleyball/",
    "art": "sport",
    "icon": "⚡",
    "palette": [
      "#f4c55f",
      "#795124",
      "#af7c38"
    ],
    "tags": [
      "배구 입문"
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-11-22",
      "lastSuccessAt": "2026-11-22",
      "note": "재확인에서 홈과 배구 영상 목록을 열었습니다."
    },
    "shortcuts": [
      {
        "label": "배구 영상",
        "url": "https://gmlduqzhd123-lab.github.io/Volleyball/#/videos"
      }
    ]
  },
  {
    "id": "art-gallery",
    "title": "우리들의 아트 갤러리",
    "creator": "찰떡쌤",
    "topics": [
      "미술"
    ],
    "desc": "우리 반 작품을 3D 전시관에 걸고 함께 둘러보는 온라인 갤러리 워크",
    "access": "웹앱",
    "note": "전시와 작품은 만든 날부터 30일 뒤 자동으로 삭제됩니다. 작품 원본은 따로 보관하세요.",
    "tip": "마음에 드는 작품을 하나 골라 어떤 점이 좋았는지 한 줄로 남겨 보게 하세요.",
    "materials": [
      { "label": "이용 가이드", "url": "https://gallery.ssamuniverse.com/guide" }
    ],
    "keys": [
      "갤러리 워크",
      "갤러리워크",
      "작품 전시",
      "전시회",
      "작품 감상",
      "미술관",
      "온라인 전시",
      "3D 전시관",
      "방명록",
      "도슨트",
      "가상 미술관"
    ],
    "url": "https://gallery.ssamuniverse.com/",
    "art": "art",
    "icon": "▣",
    "palette": [
      "#dcc7a1",
      "#5b4630",
      "#a0815a"
    ],
    "tags": [
      "작품 전시",
      "학급 활동"
    ],
    "steps": [
      "교사는 ‘교사로 입장하기’에서 Google로 로그인해 학급과 전시를 만드세요.",
      "작품을 올리고 ‘전시 열기’를 선택한 뒤 전시 코드 숫자 6자리를 학생에게 알려 주세요.",
      "학생은 ‘전시 관람하기’에서 코드를 입력하고 작품을 둘러보세요.",
      "학생이 작품을 직접 올리려면 동의서 승인을 마친 뒤 학급 암호와 학생 PIN으로 입장하세요."
    ],
    "studentNote": "선생님에게 받은 전시 코드 숫자 6자리를 입력해 전시관에 들어가세요.",
    "shortcuts": [{
      "label": "전시 관람하기",
      "url": "https://gallery.ssamuniverse.com/join",
      "note": "전시 코드 6자리 필요",
      "student": true
    }],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-23",
      "lastSuccessAt": "2026-12-23"
    }
  },
  {
    "id": "voca",
    "title": "쌤유니버스 보카",
    "creator": "찰떡쌤",
    "topics": [
      "국어"
    ],
    "desc": "낱말 문제를 풀고 타워로 성문을 지키며 어휘를 익히는 게임",
    "access": "3~6학년",
    "note": "별명과 점수는 공개 순위에 올라가니 실명을 쓰지 않게 하세요. 순위에 기록이 남는 활동은 보호자 동의를 먼저 확인하세요.",
    "tip": "모르는 낱말은 찍지 말고 ‘모르겠어요’를 눌러 뜻을 확인하게 하세요.",
    "materials": [
      { "label": "교실 수업 활용 안내", "url": "https://voca.ssamuniverse.com/classroom/" }
    ],
    "keys": [
      "어휘",
      "낱말",
      "문해력",
      "보카",
      "비슷한 말",
      "반대말",
      "맞춤법",
      "아침 활동",
      "속담",
      "관용구",
      "관용 표현",
      "낱말 퀴즈",
      "오답 노트"
    ],
    "url": "https://voca.ssamuniverse.com/",
    "art": "writing",
    "icon": "낱",
    "palette": [
      "#c9d8ae",
      "#48603a",
      "#83985f"
    ],
    "tags": [
      "3~6학년 국어",
      "학생 개별 활동"
    ],
    "steps": [
      "학년과 난이도를 고르고 실명 대신 별명을 정하세요.",
      "낱말 문제를 풀어 골드를 모으고 타워를 놓아 성문을 지키세요.",
      "마친 뒤 오답 노트에서 틀린 낱말을 다시 살펴보세요."
    ],
    "studentNote": "학년과 난이도를 고르고 별명을 정한 뒤 ‘새로 시작’을 누르세요. 실명은 쓰지 마세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-23",
      "lastSuccessAt": "2026-12-23"
    }
  },
  {
    "id": "writing-contest",
    "title": "엽쌤스쿨배 글쓰기 대회",
    "creator": "엽쌤스쿨",
    "topics": [
      "국어"
    ],
    "desc": "글감 고르기부터 상호 심사, 시상식, 작품집까지 우리 반 글쓰기 대회를 여는 도구",
    "access": "3~6학년",
    "note": "작품에 실명과 연락처를 적지 않게 하세요. 공용 기기에서는 활동 뒤 로그아웃하세요.",
    "tip": "대회를 열기 전에 ‘선생님 체험하기’로 진행 순서를 먼저 살펴보세요.",
    "keys": [
      "글쓰기",
      "글쓰기 대회",
      "백일장",
      "문학제",
      "작품집",
      "시상식",
      "상호 심사",
      "주장하는 글",
      "논설문",
      "설명하는 글",
      "이야기 쓰기",
      "속담",
      "상장",
      "자기소개",
      "진로"
    ],
    "url": "https://writing-contest-ys.vercel.app/",
    "art": "writing",
    "icon": "✎",
    "palette": [
      "#c3cee8",
      "#2f416f",
      "#7488b8"
    ],
    "tags": [
      "학생 글쓰기",
      "학급 활동"
    ],
    "steps": [
      "교사는 계정을 만들고 학급 이름과 인원을 정하세요.",
      "대회 양식과 글감을 고른 뒤 학생에게 참가 코드와 개인 입장번호를 알려 주세요.",
      "학생이 필명으로 쓴 작품을 서로 심사하고, 교사가 확인한 뒤 결과를 공개하세요."
    ],
    "studentNote": "‘학생 참가하기’를 누르고 참가 코드와 개인 입장번호를 입력하세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-23",
      "lastSuccessAt": "2026-12-23"
    }
  },
  {
    "id": "math-bridge",
    "title": "수다리 · 다섯 세계의 모험",
    "creator": "엽쌤스쿨",
    "topics": [
      "수학"
    ],
    "desc": "숫자 타일 다섯 장으로 가로와 세로 규칙을 맞춰 다리를 놓는 수학 퍼즐",
    "access": "3~6학년 · 웹앱",
    "note": "인터넷 없이 쓰려면 설정에서 모든 세계와 소리를 미리 저장하세요.",
    "tip": "‘교사 시연’으로 첫 다리를 함께 풀고 규칙을 말로 설명해 보게 하세요.",
    "keys": [
      "수다리",
      "수학 퍼즐",
      "덧셈",
      "뺄셈",
      "곱셈",
      "나눗셈",
      "약수와 배수",
      "규칙",
      "구구단",
      "연산",
      "짝수 홀수",
      "짝 활동"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Math-Bridge/",
    "art": "math",
    "icon": "＋",
    "palette": [
      "#b5dcc8",
      "#2f6650",
      "#74a78f"
    ],
    "tags": [
      "3~6학년 수학",
      "학생 개별 활동"
    ],
    "steps": [
      "‘혼자 하기’나 ‘짝과 도전’을 고르세요.",
      "가로 규칙과 세로 규칙을 읽고 숫자 타일을 빈칸에 놓으세요.",
      "‘다리 확인’을 눌러 두 규칙이 모두 맞는지 살펴보세요."
    ],
    "studentNote": "‘혼자 하기’나 ‘짝과 도전’을 고른 뒤 첫 번째 세계부터 시작하세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-23",
      "lastSuccessAt": "2026-12-23"
    }
  },
  {
    "id": "moonlight-voyage",
    "title": "달빛 항로",
    "creator": "엽쌤스쿨",
    "topics": [
      "놀이·생활"
    ],
    "desc": "보석을 모아 건물을 짓고 별을 얻는 2~4인 전략 보드게임",
    "access": "2~4인 · AI와 혼자서도 이용",
    "note": "공용 기기를 다음 학생에게 넘기기 전에는 수업 기록을 지우세요.",
    "tip": "‘수업하기’에서 학년과 활동 방식을 고르면 시간에 맞춰 마칠 수 있어요.",
    "keys": [
      "보드게임",
      "전략 게임",
      "협동",
      "보석",
      "하늘 왕국",
      "모둠 대결",
      "짝 대결",
      "할인 계산"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Splender/",
    "art": "",
    "icon": "☾",
    "palette": [
      "#bccbe8",
      "#2d4270",
      "#7189b9"
    ],
    "tags": [
      "보드게임",
      "짝·모둠 활동"
    ],
    "steps": [
      "‘수업하기’에서 학년, 활동 방식, 마칠 때를 고르세요.",
      "내 차례에 보석을 가져오거나 건물을 지으세요.",
      "가장 잘한 한 수를 고르고 이유를 나눠 보세요."
    ],
    "studentNote": "‘첫 모험 시작’을 누르세요. 처음이면 ‘게임 익히기’부터 해 보세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-23",
      "lastSuccessAt": "2026-12-23"
    }
  },
  {
    "id": "yeosu-2050",
    "title": "2050 뒤틀린 여수",
    "creator": "엽쌤스쿨",
    "topics": [
      "놀이·생활",
      "사회"
    ],
    "desc": "2050년 여수에서 사진 단서를 찾는 교실 탐험과 혼자 하는 3D 생존 게임",
    "access": "1인 · 본 게임에는 전투 장면",
    "note": "전투와 시간제한이 없는 ‘교실 탐험’이 먼저 열립니다. 본 게임에는 전투 장면이 있으니 선생님이 먼저 확인하세요.",
    "tip": "‘교실 탐험’에서 여수의 실제 사진과 상상한 2050년 풍경을 비교하고 근거를 말해 보게 하세요.",
    "keys": [
      "여수",
      "여수 기억 탐험대",
      "지역",
      "이순신광장",
      "진남관",
      "생존 게임",
      "3D 게임",
      "거북선",
      "하멜전시관",
      "벽화골목"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/2050ys/?class=1&sites=ABCDE",
    "openLabel": "교실 탐험 열기",
    "art": "",
    "icon": "⚓",
    "palette": [
      "#ecc9ab",
      "#6b4a38",
      "#b08468"
    ],
    "tags": [
      "여수 지역",
      "사진 비교"
    ],
    "steps": [
      "‘교실 탐험’에서 살펴볼 장소를 고르세요.",
      "기록 사진과 2050년 풍경을 비교하며 근거를 찾으세요.",
      "찾은 근거를 활동지에 적고 친구에게 설명하세요."
    ],
    "studentNote": "살펴볼 장소를 확인하고 ‘선택한 곳 둘러보기’를 누르세요. 활동지에 이름은 쓰지 마세요.",
    "shortcuts": [
      {
        "label": "교실 탐험",
        "url": "https://gmlduqzhd123-lab.github.io/2050ys/?class=1&sites=ABCDE",
        "note": "교실 탐험은 전투와 시간제한 없음",
        "student": true
      },
      {
        "label": "본 게임 열기",
        "url": "https://gmlduqzhd123-lab.github.io/2050ys/",
        "note": "전투 장면 있음"
      }
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-31",
      "lastSuccessAt": "2026-12-31"
    }
  },
  {
    "id": "voca-pang",
    "title": "보카팡! VocaPang",
    "creator": "엽쌤스쿨",
    "topics": [
      "영어"
    ],
    "desc": "알파벳을 옆 칸과 바꿔 영어 단어를 만드는 퍼즐 게임",
    "access": "3~6학년",
    "note": "‘듣기’는 소리가 나니 이어폰이나 스피커를 준비하세요.",
    "tip": "‘우리 반’을 누르면 한 명씩 번갈아 나와 AI와 대결할 수 있어요.",
    "keys": [
      "보카팡",
      "VocaPang",
      "영어 단어",
      "스펠링",
      "파닉스",
      "알파벳",
      "영어 듣기",
      "영어 게임",
      "단어장",
      "초등 영어",
      "낱말 퀴즈"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/VocaPang/",
    "art": "writing",
    "icon": "A",
    "palette": [
      "#f3cda6",
      "#845635",
      "#b58a60"
    ],
    "tags": [
      "3~6학년 영어",
      "학생 개별 활동"
    ],
    "steps": [
      "단어장을 고르고 ‘스펠링’, ‘퀴즈’, ‘듣기’ 중 하나를 누르세요.",
      "60초, 90초, 2분이나 시간 제한 없는 ‘연습’을 고르고 ‘혼자하기’를 누르세요.",
      "이웃한 두 글자를 바꿔 가로나 세로로 단어를 완성하세요."
    ],
    "studentNote": "단어장과 학습 방법을 고르고 ‘혼자하기’를 누르세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-31",
      "lastSuccessAt": "2026-12-31"
    }
  },
  {
    "id": "grade-review",
    "title": "1~2학년 복습",
    "creator": "엽쌤스쿨",
    "topics": [
      "국어",
      "수학"
    ],
    "desc": "국어, 수학, 통합 교과를 전자칠판과 태블릿으로 복습하는 도구",
    "access": "1~2학년",
    "note": "도장과 푼 문제 기록은 쓰던 기기에만 남으니 같은 기기를 쓰게 하세요.",
    "tip": "‘학생 접속 QR 보기’를 띄우면 태블릿에서 바로 혼자 복습을 시작할 수 있어요.",
    "keys": [
      "저학년",
      "통합 교과",
      "바른 생활",
      "슬기로운 생활",
      "즐거운 생활",
      "한글",
      "받침",
      "글자 만들기",
      "덧셈",
      "뺄셈",
      "가르기와 모으기",
      "복습",
      "빙고",
      "퀴즈"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Grade-2/",
    "art": "math",
    "icon": "1·2",
    "palette": [
      "#b5dcc8",
      "#2f6650",
      "#74a78f"
    ],
    "tags": [
      "1~2학년 복습",
      "전자칠판"
    ],
    "steps": [
      "처음 화면에서 1학년, 2학년, 1·2학년 중 하나를 고르세요.",
      "함께할 때는 ‘그림 퀴즈’나 ‘빙고 땅따먹기’를 전자칠판에 띄우세요.",
      "혼자 할 때는 ‘혼자 복습하기’에서 ‘오늘의 10문제’를 푸세요."
    ],
    "studentNote": "학년을 고르고 ‘혼자 복습하기’를 누르세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-31",
      "lastSuccessAt": "2026-12-31"
    }
  },
  {
    "id": "urimal",
    "title": "우리말 원정대",
    "creator": "엽쌤스쿨",
    "topics": [
      "국어"
    ],
    "desc": "여섯 마당을 모험하며 우리말 1,000가지를 익히는 게임",
    "access": "1~6학년",
    "note": "처음에는 소리가 꺼져 있어요. 모험 기록은 기기에 저장되니 이어서 하려면 같은 기기를 쓰세요.",
    "tip": "싸우기를 어려워하면 차림표에서 ‘쉬운 전투’를 켜 주세요.",
    "keys": [
      "우리말",
      "순우리말",
      "어휘",
      "낱말",
      "문해력",
      "한글날",
      "모험 게임",
      "RPG",
      "낱말 도감"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/RPG/urimal/",
    "art": "writing",
    "icon": "말",
    "palette": [
      "#c9d8ae",
      "#48603a",
      "#83985f"
    ],
    "tags": [
      "우리말 어휘",
      "학생 개별 활동"
    ],
    "steps": [
      "‘새로운 모험’을 누르고 전사, 마법사, 치유사 중 하나를 고르세요.",
      "‘모험 떠나기’를 누른 뒤 ‘길찾기’를 따라 마을 친구를 찾아가세요.",
      "‘낱말 도감’에서 모은 우리말을 다시 연습하세요."
    ],
    "studentNote": "‘새로운 모험’을 누르고 함께할 모험가를 고르세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-31",
      "lastSuccessAt": "2026-12-31"
    }
  },
  {
    "id": "typo-monster",
    "title": "오타 몬스터",
    "creator": "엽쌤스쿨",
    "topics": [
      "국어"
    ],
    "desc": "헷갈리는 맞춤법 11가지를 만화 100컷과 퀴즈로 익히는 학습만화",
    "access": "1~6학년",
    "tip": "전자칠판에서는 말풍선을 가리고 바른 말을 먼저 맞혀 보게 하세요.",
    "keys": [
      "맞춤법",
      "띄어쓰기",
      "받아쓰기",
      "낫다 낳다",
      "되다 돼다",
      "웬일 왠일",
      "며칠",
      "만화",
      "웹툰",
      "퀴즈",
      "임명장"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Korean-Comic-Book/",
    "art": "writing",
    "icon": "오",
    "palette": [
      "#c3cee8",
      "#2f416f",
      "#7488b8"
    ],
    "tags": [
      "맞춤법",
      "학습만화"
    ],
    "steps": [
      "‘만화 읽기 시작하기’를 누르세요.",
      "오른쪽 화살표로 컷을 넘기며 헷갈리는 두 낱말의 차이를 찾으세요.",
      "한 화를 읽은 뒤 퀴즈를 풀어 도장을 모으세요."
    ],
    "studentNote": "‘만화 읽기 시작하기’를 누르고 1화부터 읽으세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-31",
      "lastSuccessAt": "2026-12-31"
    }
  },
  {
    "id": "four-cuts",
    "title": "내일 네 컷",
    "creator": "엽쌤스쿨",
    "topics": [
      "국어"
    ],
    "desc": "5학년 국어 1·2학기를 만화 204화와 활동지로 배우는 도구",
    "access": "5학년",
    "tip": "‘대사 가리기’를 켜고 그림만 보며 이야기를 짐작해 보게 하세요.",
    "keys": [
      "5학년 국어",
      "국어 교과서",
      "만화",
      "웹툰",
      "활동지",
      "네 컷 만화",
      "차시",
      "대화",
      "토의",
      "매체",
      "학급회의"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Korean-5-Grade-Comic/",
    "art": "writing",
    "icon": "컷",
    "palette": [
      "#d7cced",
      "#5a4b85",
      "#9a8ab8"
    ],
    "tags": [
      "5학년 국어",
      "학습만화"
    ],
    "steps": [
      "학기와 단원을 고르고 ‘첫 화 읽기’를 누르세요.",
      "만화를 읽고 끝에 나오는 질문에 답해 보세요.",
      "교사는 ‘선생님 모드’에서 차시별 수업 예시를 보고 활동지를 인쇄하세요."
    ],
    "studentNote": "선생님이 안내한 학기와 단원을 고르고 만화를 읽으세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-31",
      "lastSuccessAt": "2026-12-31"
    }
  },
  {
    "id": "math-comic",
    "title": "우리 학교 지하에 12층이 있다고?!",
    "creator": "엽쌤스쿨",
    "topics": [
      "수학"
    ],
    "desc": "5학년 수학 12개 단원을 웹툰 240쪽과 미션으로 배우는 전자책",
    "access": "5학년",
    "tip": "단원을 시작할 때 첫 장면만 함께 읽고 어떤 수학이 필요한지 이야기해 보세요.",
    "keys": [
      "5학년 수학",
      "만화",
      "웹툰",
      "전자책",
      "혼합 계산",
      "약수와 배수",
      "대응 관계",
      "약분과 통분",
      "분수",
      "다각형의 넓이",
      "어림하기",
      "합동과 대칭",
      "소수의 곱셈",
      "직육면체",
      "평균과 가능성"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Math-Comic-Book/",
    "art": "math",
    "icon": "B12",
    "palette": [
      "#d7cced",
      "#5a4b85",
      "#9a8ab8"
    ],
    "tags": [
      "5학년 수학",
      "학습만화"
    ],
    "steps": [
      "‘책 펼치기’를 누르고 층별 안내도에서 배울 단원을 고르세요.",
      "화살표로 쪽을 넘기며 만화를 읽으세요.",
      "만화에 나오는 미션과 개념 문제를 공책에 풀어 보세요."
    ],
    "studentNote": "‘책 펼치기’를 누르고 선생님이 안내한 층을 고르세요.",
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-31",
      "lastSuccessAt": "2026-12-31"
    }
  },
  {
    "id": "last-broad",
    "title": "마지막 방송까지 8분",
    "creator": "엽쌤스쿨",
    "topics": [
      "놀이·생활"
    ],
    "desc": "방송 사고 전으로 시간을 되돌려 원인을 찾는 학교 방송실 추리 게임",
    "access": "웹앱",
    "note": "앱 안에서는 제목이 ‘한려 FM’으로 나와요. 소리가 부담되면 ‘소리 없이 글로 보기’를 고르세요.",
    "tip": "모둠이 함께 단서를 읽고 원인을 고른 까닭을 말해 보게 하세요.",
    "keys": [
      "여가용",
      "추리 게임",
      "시간 루프",
      "방송부",
      "방송실",
      "단서 찾기",
      "한려 FM",
      "문제 해결"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Last-Broad/",
    "art": "",
    "icon": "◷",
    "palette": [
      "#c3cee8",
      "#2f416f",
      "#7488b8"
    ],
    "tags": [
      "추리 게임"
    ],
    "steps": [
      "‘사고 방송 듣기’나 ‘소리 없이 글로 보기’를 누르세요.",
      "헤드폰을 써서 시간을 되돌리고 방송실 곳곳을 살펴보세요.",
      "단서를 모은 뒤 ‘원인 고르기’에서 방송 사고의 원인을 확인하세요."
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-31",
      "lastSuccessAt": "2026-12-31"
    }
  },
  {
    "id": "file-tuk",
    "title": "툭",
    "creator": "엽쌤스쿨",
    "topics": [
      "교사 업무"
    ],
    "desc": "PDF 변환과 합치기, 사진 용량 줄이기, ZIP 풀기를 한곳에서 하는 도구",
    "access": "웹앱",
    "note": "한글·워드·엑셀·PPT를 PDF로 바꾸려면 윈도우 프로그램과 한컴오피스나 MS 오피스가 필요해요.",
    "tip": "아이폰 사진(HEIC)을 JPG로 바꾸거나 알림장에 올릴 사진 용량을 줄일 때 써 보세요.",
    "keys": [
      "업무용",
      "PDF",
      "PDF 변환",
      "PDF 합치기",
      "사진 용량",
      "파일 용량",
      "스캔",
      "HEIC",
      "JPG",
      "ZIP",
      "압축 풀기",
      "워터마크",
      "파일 변환"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/Change-File/",
    "art": "writing",
    "icon": "툭",
    "palette": [
      "#f3cda6",
      "#845635",
      "#b58a60"
    ],
    "tags": [
      "파일 정리"
    ],
    "steps": [
      "‘웹에서 바로 쓰기’에 파일을 끌어다 놓으세요.",
      "나온 단추 중에서 ‘PDF 하나로 묶기’처럼 할 일을 누르세요.",
      "바뀐 새 파일을 내려받아 확인하세요. 원본은 그대로 남아요."
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-31",
      "lastSuccessAt": "2026-12-31"
    }
  },
  {
    "id": "school-work",
    "title": "슬기로운 교직실무",
    "creator": "엽쌤스쿨",
    "topics": [
      "교사 업무"
    ],
    "desc": "기안문 작성, 공문서 교정, 학교회계 계산을 돕는 교직실무 도구",
    "access": "웹앱",
    "note": "금액과 한도 기준은 해마다 바뀌니 집행 전에 올해 지침과 행정실 안내를 확인하세요. 실제 학생 개인정보는 입력하지 마세요.",
    "tip": "처음이라면 ‘신규 교사 3분 체험’부터 해 보세요.",
    "keys": [
      "업무용",
      "공문서",
      "기안문",
      "에듀파인",
      "품의",
      "학교회계",
      "강사료",
      "출장 여비",
      "개산급 정산",
      "보직 교사",
      "신규 교사",
      "1급 정교사 연수",
      "동의서",
      "결재선"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/ys2027/",
    "art": "writing",
    "icon": "≡",
    "palette": [
      "#b5dcc8",
      "#2f6650",
      "#74a78f"
    ],
    "tags": [
      "교사 업무",
      "신규 교사"
    ],
    "steps": [
      "‘포털 시작하기’를 누르고 공문서, 학교회계, 보직·AI 중 하나를 고르세요.",
      "기안문은 ‘기안문 · 표 빌더’에서 예시 양식을 골라 고쳐 쓰세요.",
      "‘린터 점검’으로 날짜와 표현을 확인한 뒤 서식을 복사하세요."
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-31",
      "lastSuccessAt": "2026-12-31"
    }
  },
  {
    "id": "school-free",
    "title": "학교자율시간 신청서 점검기",
    "creator": "엽쌤스쿨",
    "topics": [
      "교사 업무"
    ],
    "desc": "전남 초등학교 학교자율시간 신청서와 시수 편성표를 점검하는 도구",
    "access": "전남 초등학교용",
    "note": "2027학년도 전남 초등학교 신청서 기준이에요. 점검 결과는 참고 자료이니 마지막 판단은 직접 하세요.",
    "keys": [
      "업무용",
      "학교자율시간",
      "시수",
      "시수 편성표",
      "교육과정",
      "신청서",
      "의견서",
      "교육지원청",
      "HWP",
      "전남"
    ],
    "url": "https://gmlduqzhd123-lab.github.io/School-Free/",
    "art": "writing",
    "icon": "✓",
    "palette": [
      "#c3cee8",
      "#2f416f",
      "#7488b8"
    ],
    "tags": [
      "교육과정 업무"
    ],
    "steps": [
      "한 학교 신청서는 ‘학교용’, 여러 학교는 ‘교육지원청용’을 고르세요.",
      "‘신청서 선택’을 눌러 한글 파일을 넣고 시수와 지적 사항을 원문과 대조하세요.",
      "전달할 내용을 ‘의견서에 넣기’로 모으고, 창을 닫기 전에 ‘기록 저장’을 누르세요."
    ],
    "linkAudit": {
      "result": "checked",
      "checkedAt": "2026-12-31",
      "lastSuccessAt": "2026-12-31"
    }
  }
];
const thumbnails = {
  "voca-pang": "./assets/preview-voca-pang.webp",
  "grade-review": "./assets/preview-grade-review.webp",
  "urimal": "./assets/preview-urimal.webp",
  "typo-monster": "./assets/preview-typo-monster.webp",
  "four-cuts": "./assets/preview-four-cuts.webp",
  "math-comic": "./assets/preview-math-comic.webp",
  "last-broad": "./assets/preview-last-broad.webp",
  "file-tuk": "./assets/preview-file-tuk.webp",
  "school-work": "./assets/preview-school-work.webp",
  "school-free": "./assets/preview-school-free.webp",
  "sweat-expedition": "./assets/preview-sweat-expedition.webp",
  "math-studio": "./assets/preview-math-studio.webp",
  "writing-room": "./assets/preview-writing-room.webp",
  "fire-safety": "./assets/preview-fire-safety.webp",
  "rollin-thunder": "./assets/preview-rollin-thunder.webp",
  "math-survival": "./assets/preview-math-survival.webp",
  "tidy-task": "./assets/preview-tidy-task.webp",
  "shookshok": "./assets/preview-shookshok.webp",
  "tidy-up": "./assets/preview-tidy-up.webp",
  "escape-class": "./assets/preview-escape-class.webp",
  "reading-forest": "./assets/preview-reading-forest.webp",
  "lesson-plan": "./assets/preview-lesson-plan.webp",
  "old-game": "./assets/preview-old-game.webp",
  "cooking": "./assets/preview-cooking.webp",
  "ysk-food": "./assets/preview-ysk-food.webp",
  "acapella": "./assets/preview-acapella.webp",
  "asian-game": "./assets/preview-asian-game.webp",
  "history": "./assets/preview-history.webp",
  "translation": "./assets/preview-translation.webp",
  "halloween": "./assets/preview-halloween.webp",
  "heart-connecting": "./assets/preview-heart-connecting.webp",
  "thinking": "./assets/preview-thinking.webp",
  "vibe-for-u": "./assets/preview-vibe-for-u.webp",
  "runrun": "./assets/preview-runrun.webp",
  "bingo": "./assets/preview-bingo.webp",
  "code-cart": "./assets/preview-code-cart.webp",
  "math-marvel": "./assets/preview-math-marvel.webp",
  "everything-class": "./assets/preview-everything-class.webp",
  "for-teacher": "./assets/preview-for-teacher.webp",
  "nicehelperys": "./assets/preview-nicehelperys.webp",
  "padlet": "./assets/preview-padlet.webp",
  "hwp": "./assets/preview-hwp.webp",
  "making-film": "./assets/preview-making-film.webp",
  "class-acave": "./assets/preview-class-acave.webp",
  "teacher-game": "./assets/preview-teacher-game.webp",
  "destiny": "./assets/preview-destiny.webp",
  "hand-free-game": "./assets/preview-hand-free-game.webp",
  "worms": "./assets/preview-worms.webp",
  "odyssey-run": "./assets/preview-odyssey-run.webp",
  "life-photo": "./assets/preview-life-photo.webp",
  "acapella-maker": "./assets/preview-acapella-maker.webp",
  "ysschool": "./assets/preview-ysschool.webp",
  "volleyball": "./assets/preview-volleyball.webp",
  "art-gallery": "./assets/preview-art-gallery.webp",
  "voca": "./assets/preview-voca.webp",
  "writing-contest": "./assets/preview-writing-contest.webp",
  "math-bridge": "./assets/preview-math-bridge.webp",
  "moonlight-voyage": "./assets/preview-moonlight-voyage.webp",
  "yeosu-2050": "./assets/preview-yeosu-2050.webp"
};
// Apps that have a mascot icon at assets/icons/<id>.webp, the whole 186 x 132 drawing on a transparent background.
const appIcons = new Set([
  "voca-pang", "grade-review", "urimal", "typo-monster", "four-cuts", "math-comic", "last-broad", "file-tuk", "school-work", "school-free",
  "acapella",
  "acapella-maker",
  "art-gallery",
  "asian-game",
  "bingo",
  "class-acave",
  "code-cart",
  "cooking",
  "destiny",
  "escape-class",
  "everything-class",
  "fire-safety",
  "for-teacher",
  "halloween",
  "hand-free-game",
  "heart-connecting",
  "history",
  "hwp",
  "lesson-plan",
  "life-photo",
  "making-film",
  "math-bridge",
  "math-marvel",
  "math-studio",
  "math-survival",
  "moonlight-voyage",
  "nicehelperys",
  "odyssey-run",
  "old-game",
  "padlet",
  "reading-forest",
  "rollin-thunder",
  "runrun",
  "shookshok",
  "sweat-expedition",
  "teacher-game",
  "thinking",
  "tidy-task",
  "tidy-up",
  "translation",
  "vibe-for-u",
  "voca",
  "volleyball",
  "worms",
  "writing-contest",
  "writing-room",
  "yeosu-2050",
  "ysk-food",
  "ysschool"
]);

// 썸네일을 바꾼 앱의 이미지 번호. 그림을 새로 넣을 때 1씩 올린다.
const previewRevisions = {
  "acapella": 2,
  "acapella-maker": 2,
  "asian-game": 2,
  "bingo": 2,
  "class-acave": 2,
  "code-cart": 2,
  "cooking": 2,
  "destiny": 3,
  "escape-class": 2,
  "everything-class": 3,
  "fire-safety": 2,
  "for-teacher": 2,
  "halloween": 2,
  "hand-free-game": 2,
  "heart-connecting": 3,
  "history": 2,
  "hwp": 2,
  "life-photo": 2,
  "making-film": 2,
  "math-bridge": 2,
  "math-marvel": 2,
  "math-studio": 2,
  "math-survival": 2,
  "moonlight-voyage": 2,
  "nicehelperys": 3,
  "odyssey-run": 2,
  "old-game": 2,
  "padlet": 2,
  "rollin-thunder": 3,
  "runrun": 3,
  "shookshok": 2,
  "sweat-expedition": 2,
  "teacher-game": 3,
  "thinking": 2,
  "tidy-up": 2,
  "translation": 3,
  "vibe-for-u": 2,
  "voca": 2,
  "volleyball": 2,
  "worms": 2,
  "writing-room": 3,
  "yeosu-2050": 2,
  "ysk-food": 2,
  "ysschool": 2
};
const studentQRs = {
  "sweat-expedition": "./assets/qr-sweat-expedition.png",
  "reading-forest": "./assets/qr-reading-forest.png",
  "fire-safety": "./assets/qr-fire-safety.png",
  "math-survival": "./assets/qr-math-survival.png",
  "tidy-up": "./assets/qr-tidy-up.png",
  "escape-class": "./assets/qr-escape-class.png",
  "history": "./assets/qr-history.png",
  "vibe-for-u": "./assets/qr-vibe-for-u.png",
  "code-cart": "./assets/qr-code-cart.png",
  "art-gallery": "./assets/qr-art-gallery.png",
  "voca": "./assets/qr-voca.png",
  "writing-contest": "./assets/qr-writing-contest.png",
  "math-bridge": "./assets/qr-math-bridge.png",
  "moonlight-voyage": "./assets/qr-moonlight-voyage.png",
  "yeosu-2050": "./assets/qr-yeosu-2050.png",
  "voca-pang": "./assets/qr-voca-pang.png",
  "grade-review": "./assets/qr-grade-review.png",
  "urimal": "./assets/qr-urimal.png",
  "typo-monster": "./assets/qr-typo-monster.png",
  "four-cuts": "./assets/qr-four-cuts.png",
  "math-comic": "./assets/qr-math-comic.png"
};
const studentFirstScreens = {
  "sweat-expedition": "모둠 비밀번호 입력",
  "reading-forest": "학급 로그인",
  "fire-safety": "훈련 시작",
  "math-survival": "학년과 지역 선택",
  "tidy-up": "활동 시작",
  "escape-class": "새 게임 시작 화면",
  history: "새 탐험 또는 이어하기",
  "vibe-for-u": "뚝딱이 인사 화면",
  "code-cart": "레이서 선택",
  "art-gallery": "전시 코드 입력",
  "voca": "학년과 별명 정하기",
  "writing-contest": "대회 첫 화면",
  "math-bridge": "놀이 방식 선택",
  "moonlight-voyage": "게임 첫 화면",
  "yeosu-2050": "여수 기억 탐험대",
  "voca-pang": "단어장과 학습 방법 선택",
  "grade-review": "학년 선택",
  "urimal": "게임 첫 화면",
  "typo-monster": "만화 소개 화면",
  "four-cuts": "만화 책장",
  "math-comic": "책 표지"
};
const studentActivityFirstScreens = {
  "reading-forest": "활동 읽기",
  cooking: "레시피 보기",
  "escape-class": "방탈출 준비 화면",
  "vibe-for-u": "학생 체험 화면"
};

const studentQRInstructions = {
  "sweat-expedition": "안내받은 모둠 비밀번호를 입력하세요.",
  "fire-safety": "기기를 가로로 돌리고 ‘훈련 시작’을 누르세요.",
  "math-survival": "안내받은 학년과 지역을 선택하세요.",
  "tidy-up": "‘활동 시작’을 누르고 공간을 고르세요.",
  "escape-class": "모둠당 한 대로 새 게임을 시작하세요.",
  history: "새 탐험을 시작하거나 이어하기 코드를 입력하세요.",
  "vibe-for-u": "처음이면 ‘건너뛰기’를 누른 뒤 ‘학생으로 시작’에서 체험을 시작하세요.",
  "code-cart": "레이서를 선택하세요.",
  "art-gallery": "안내받은 전시 코드 숫자 6자리를 입력하세요.",
  "voca": "학년을 고르고 실명 대신 별명을 정한 뒤 시작하세요.",
  "writing-contest": "‘학생 참가하기’를 누르고 참가 코드와 개인 입장번호를 입력하세요.",
  "math-bridge": "‘혼자 하기’나 ‘짝과 도전’을 고르세요.",
  "moonlight-voyage": "‘첫 모험 시작’을 누르세요.",
  "yeosu-2050": "장소를 확인하고 ‘선택한 곳 둘러보기’를 누르세요.",
  "voca-pang": "단어장과 학습 방법을 고르고 ‘혼자하기’를 누르세요.",
  "grade-review": "학년을 고르고 ‘혼자 복습하기’를 누르세요.",
  "urimal": "‘새로운 모험’을 누르고 함께할 모험가를 고르세요.",
  "typo-monster": "‘만화 읽기 시작하기’를 누르고 1화부터 읽으세요.",
  "four-cuts": "선생님이 안내한 학기와 단원을 고르고 만화를 읽으세요.",
  "math-comic": "‘책 펼치기’를 누르고 선생님이 안내한 층을 고르세요."
};

const studentActivityQRInstructions = {
  cooking: "레시피에서 재료와 만드는 순서를 확인하세요.",
  "escape-class": "모둠과 방탈출을 준비하세요.",
  "vibe-for-u": "학생 체험 화면의 안내를 따라 하세요."
};

const classroomSituations = [
  {
    label: "수업 도입",
    keywords: ["도입 활동", "흥미 유발", "동기 유발", "수업 시작"],
    appIds: ["history", "fire-safety", "halloween", "everything-class"],
    quickSearch: true
  },
  {
    label: "단원 복습",
    keywords: ["단원 정리", "수업 마무리", "복습 퀴즈", "복습 게임", "배운 내용 확인"],
    appIds: ["math-studio", "math-survival", "history", "bingo", "math-marvel", "voca", "math-bridge", "grade-review", "voca-pang"],
    quickSearch: true
  },
  {
    label: "발표자 뽑기",
    keywords: ["발표 순서", "발표 순번", "발표 차례", "발표자 추첨", "발표자 정하기", "학생 뽑기", "이름 뽑기", "랜덤 추첨", "무작위 추첨", "돌림판", "번호 뽑기", "랜덤 뽑기"],
    appIds: ["rollin-thunder", "runrun"],
    quickSearch: true
  },
  {
    label: "모둠 활동",
    keywords: ["모둠 수업", "모둠별 활동", "조별 활동", "팀 활동", "팀 대항"],
    appIds: ["sweat-expedition", "escape-class", "bingo"]
  },
  {
    label: "작품 감상",
    keywords: ["미술 감상", "작품 전시", "전시회", "갤러리 워크", "작품 발표"],
    appIds: ["art-gallery"]
  },
  {
    label: "수업 자료 준비",
    keywords: ["수업 준비", "교수 학습 자료", "자료 만들기", "수업 자료 만들기"],
    appIds: ["lesson-plan", "everything-class", "translation", "math-studio"]
  },
  {
    label: "친구 관계",
    keywords: ["우정", "또래 관계", "친구 갈등", "갈등 해결", "인성 교육", "도덕", "학교폭력 예방", "친구 싸움", "다툼"],
    appIds: ["escape-class", "heart-connecting"]
  },
  {
    label: "새 학기",
    keywords: ["3월", "첫 만남", "첫날", "학기 초", "학급 세우기", "아이스브레이킹"],
    appIds: ["escape-class", "heart-connecting", "rollin-thunder", "destiny"]
  },
  {
    label: "생활기록부 정리",
    keywords: ["생기부", "종합의견", "행동특성"],
    appIds: ["nicehelperys"]
  }
];

// Shown above the app list while nothing is searched or filtered.
const usualRecommendations = { title: "지금 추천", ids: ["escape-class", "math-survival", "fire-safety", "history"] };

// Takes the place of the usual ones every year between these days (month-day, Korean time, both included).
const seasonalRecommendations = [
  { title: "새 학기 추천", from: "02-01", until: "03-31", ids: ["escape-class", "moonlight-voyage", "sweat-expedition", "fire-safety"] }
];

// Shown first in the app list with a "새 앱" label until this day (Korean time).
const newApps = {
  until: "2027-01-31",
  ids: ["voca-pang", "grade-review", "urimal", "typo-monster", "four-cuts", "math-comic", "last-broad", "file-tuk", "school-work", "school-free",
    "voca", "math-bridge", "art-gallery", "writing-contest", "moonlight-voyage", "yeosu-2050"]
};

// Apps for lesson preparation, school work and teachers' own free time. Every other app is one to use with students.
const teacherApps = [
  "math-studio", "lesson-plan", "everything-class", "translation", "shookshok", "class-acave",
  "tidy-task", "for-teacher", "nicehelperys", "padlet", "hwp", "making-film",
  "hand-free-game", "ysk-food", "volleyball", "acapella-maker", "ysschool",
  "file-tuk", "school-work", "school-free"
];

const searchEquivalentPhrases = [
  ["가입 없이", "로그인 없이", "회원가입 없이", "계정 없이", "무가입", "무로그인", "가입 없는", "로그인 없는", "회원가입 없는", "계정 없는"],
  ["Windows", "윈도우"],
  ["Windows 10", "윈도우 10"],
  ["Windows 11", "윈도우 11"],
  ["MacBook", "맥북"],
  ["자리 배치", "자리 바꾸기", "자리 정하기", "자리표", "좌석 배치", "자리 뽑기", "짝 바꾸기", "짝꿍 바꾸기"],
  ["HWP", "한글 파일", "한글 문서", "한컴"],
  ["다국어", "다문화"],
  ["아카펠라", "노래", "합창"],
  ["영상 제작", "영상 만들기", "동영상"],
  ["네컷", "인생네컷", "포토부스"],
  ["독서", "책 읽기"],
  ["할로윈", "핼러윈", "헬로윈", "할로윈 데이", "핼러윈 데이", "Halloween"],
  ["낱말", "단어"],
  ["글쓰기", "글짓기"],
  ["대피", "소방 훈련", "화재 예방", "재난"],
  ["학급 운영", "학급 경영"],
  ["빙고", "bingo"],
  ["보카", "voca"],
  ["패들렛", "padlet"],
  ["수학", "math"],
  ["학교폭력", "학폭"],
  ["모둠 짜기", "모둠 나누기", "모둠 편성", "모둠 정하기"]
];

// Original app screens and author guides. maxMinutes is the upper bound for one activity.
// An activity's url opens the activity itself on its original site.
// short is the time shown on phone cards. Leave it out when the time covers only part of the app, such as a quiz timer.
// recommended marks a value the site owner set because the original app does not state it.
const elementaryGrades = ["1", "2", "3", "4", "5", "6"];
const classroomPlanning = {
  "sweat-expedition": {
    preparation: { label: "수업을 연 뒤 학생에게 모둠 비밀번호 네 자리를 알려 주세요.", source: "https://physical-pi.vercel.app/guide" },
    grade: { label: "초등 1~6학년 · 학년군 선택", values: elementaryGrades, source: "https://physical-pi.vercel.app/today" },
    duration: {
      label: "오늘 수업 · 40분",
      short: "40분",
      source: "https://physical-pi.vercel.app/today",
      activities: [{ id: "today", name: "오늘 수업", maxMinutes: 40, url: "https://physical-pi.vercel.app/today" }]
    }
  },
  "math-survival": {
    preparation: { label: "수업에 사용할 학년과 지역을 정해 알려 주세요.", source: "https://gmlduqzhd123-lab.github.io/Math-Survival/" },
    grade: { label: "초등 1~6학년 · 학년 선택", values: elementaryGrades, source: "https://gmlduqzhd123-lab.github.io/Math-Survival/" },
    duration: {
      label: "타임 서바이벌 · 8·15·20·30분 선택",
      short: "8~30분",
      source: "https://github.com/gmlduqzhd123-lab/Math-Survival/blob/main/GAME_DESIGN_3.0.md",
      activities: [8, 15, 20, 30].map(maxMinutes => ({ name: "타임 서바이벌", maxMinutes }))
    }
  },
  "tidy-up": {
    grade: { label: "초등 5학년 · 실과", values: ["5"], source: "https://djqanrudgns12.github.io/tidy-up/" },
    duration: {
      label: "한 차시 수업 · 40분 권장",
      short: "40분",
      source: "https://djqanrudgns12.github.io/tidy-up/",
      recommended: true,
      activities: [{ name: "한 차시 수업", maxMinutes: 40 }]
    }
  },
  "math-studio": {
    grade: { label: "초등 1~6학년 · 학년 선택", values: elementaryGrades, source: "https://djqanrudgns12.github.io/math-game-prompt/" },
    duration: {
      label: "게임 한 판 · 45·60·90·120초 선택",
      source: "https://djqanrudgns12.github.io/math-game-prompt/"
    },
    preparation: { label: "수학 활동지와 생성형 AI 도구를 준비하고, 만든 게임을 수업 전에 점검하세요.", source: "https://djqanrudgns12.github.io/math-game-prompt/" }
  },
  "fire-safety": {
    grade: { label: "초등 1~6학년 · 학년군 선택", values: elementaryGrades, source: "https://gmlduqzhd123-lab.github.io/Fire-Safety/" },
    duration: {
      label: "핵심 대피 체험 · 3분 / 수업 운영 · 40분",
      short: "3분 또는 40분",
      source: "https://gmlduqzhd123-lab.github.io/Fire-Safety/",
      activities: [{ name: "핵심 대피 체험", maxMinutes: 3 }, { name: "수업 운영", maxMinutes: 40 }]
    },
    preparation: { label: "전자칠판이나 모둠별 기기를 준비하고, 선생님 도구에서 학년군과 진행 모드를 고르세요.", source: "https://gmlduqzhd123-lab.github.io/Fire-Safety/" }
  },
  "escape-class": {
    preparation: { label: "모둠마다 태블릿이나 PC 한 대를 준비하고 모둠 역할을 나눠 주세요.", source: "https://gmlduqzhd123-lab.github.io/Escape-Class/#/teacher" },
    grade: { label: "초등 3~6학년", values: ["3", "4", "5", "6"], source: "https://gmlduqzhd123-lab.github.io/Escape-Class/#/teacher" },
    duration: {
      label: "방탈출 1회 · 약 20~25분 / 전체 수업 · 40분",
      short: "20~25분",
      source: "https://gmlduqzhd123-lab.github.io/Escape-Class/#/teacher",
      activities: [
        { id: "escape-game", name: "방탈출 1회", timeLabel: "약 20~25분", maxMinutes: 25, url: "https://gmlduqzhd123-lab.github.io/Escape-Class/#/setup", studentQR: "./assets/qr-escape-class-escape-game.png" },
        { name: "전체 수업", maxMinutes: 40 }
      ]
    }
  },
  "reading-forest": {
    preparation: { label: "교사로 로그인해 학급을 열고 학생에게 아이디와 비밀번호를 알려 주세요.", source: "https://reading-blush-zeta.vercel.app/start?mode=new" },
    studentClassroomNote: "미션 질문은 바로 읽을 수 있어요. 글 작성·제출은 내 교실에서 배정된 미션을 여세요.",
    grade: { label: "초등 3~6학년 · 독서 미션", values: ["3", "4", "5", "6"], source: "https://reading-blush-zeta.vercel.app/missions" },
    duration: {
      label: "미션 1개 · 3~4학년 약 10~20분 / 5~6학년 약 15~25분",
      short: "10~25분",
      source: "https://reading-blush-zeta.vercel.app/missions",
      activities: [
        { id: "empathy-34-question", name: "그때 어떤 마음이었을까?", maxMinutes: 10, grades: ["3", "4"] },
        { id: "courage-34-writing", name: "주인공에게 보내는 응원 편지", maxMinutes: 15, grades: ["3", "4"] },
        { id: "courage-34-revision", name: "응원 편지를 한 번 더!", maxMinutes: 20, grades: ["3", "4"] },
        { id: "courage-56-question", name: "용기와 무모함의 갈림길", maxMinutes: 15, grades: ["5", "6"] },
        { id: "courage-56-writing", name: "내가 생각하는 진짜 용기", maxMinutes: 25, grades: ["5", "6"] },
        { id: "courage-34-question", name: "작은 용기를 찾아라!", maxMinutes: 10, grades: ["3", "4"] },
        { id: "courage-56-revision", name: "다른 생각을 만나 더 단단해진 글", maxMinutes: 25, grades: ["5", "6"] },
        { id: "empathy-34-writing", name: "다른 인물의 하루 일기", maxMinutes: 15, grades: ["3", "4"] },
        { id: "empathy-34-revision", name: "마음이 더 잘 보이는 일기", maxMinutes: 20, grades: ["3", "4"] },
        { id: "empathy-56-question", name: "같은 사건, 서로 다른 이야기", maxMinutes: 15, grades: ["5", "6"] },
        { id: "empathy-56-writing", name: "동의하지 않아도 이해할 수 있을까?", maxMinutes: 25, grades: ["5", "6"] },
        { id: "empathy-56-revision", name: "단정 대신 근거로 말하기", maxMinutes: 25, grades: ["5", "6"] },
        { id: "fairness-34-question", name: "모두에게 똑같으면 공평할까?", maxMinutes: 10, grades: ["3", "4"] },
        { id: "fairness-34-writing", name: "책 속 마을의 새 약속", maxMinutes: 15, grades: ["3", "4"] },
        { id: "fairness-34-revision", name: "놓친 친구가 없는 약속", maxMinutes: 20, grades: ["3", "4"] },
        { id: "fairness-56-question", name: "규칙은 누구를 위한 걸까?", maxMinutes: 15, grades: ["5", "6"] },
        { id: "fairness-56-writing", name: "더 공정한 선택을 제안해요", maxMinutes: 25, grades: ["5", "6"] },
        { id: "fairness-56-revision", name: "반대 의견까지 담은 제안서", maxMinutes: 25, grades: ["5", "6"] }
      ].map(activity => ({
        ...activity,
        timeLabel: `약 ${activity.maxMinutes}분`,
        studentQR: `./assets/qr-reading-forest-${activity.id}.png`,
        url: `https://reading-blush-zeta.vercel.app/missions/${activity.id}`
      }))
    }
  },
  "lesson-plan": {
    grade: { label: "초등 1~6학년 · 지도안 자료", values: elementaryGrades, source: "https://gmlduqzhd123-lab.github.io/lesson-plan/" }
  },
  "old-game": {
    grade: { label: "초등 1~6학년 권장", values: elementaryGrades, source: "https://gmlduqzhd123-lab.github.io/old-game/", recommended: true },
    duration: {
      label: "색상 매칭 1판 · 30초 / 쉬는 시간 · 10분 권장",
      short: "10분",
      source: "https://gmlduqzhd123-lab.github.io/old-game/",
      recommended: true,
      activities: [
        { name: "색상 매칭 1판", timeLabel: "30초", maxMinutes: .5 },
        { name: "쉬는 시간 게임", maxMinutes: 10 }
      ]
    }
  },
  cooking: {
    grade: { label: "초등 5~6학년 · 실과 요리", values: ["5", "6"], source: "https://gmlduqzhd123-lab.github.io/cooking-/" },
    duration: {
      label: "실과 레시피별 · 5학년 5~25분 / 6학년 5~40분",
      short: "5~40분",
      source: "https://gmlduqzhd123-lab.github.io/cooking-/",
      activities: [
        { id: "banana-shake", name: "바나나 셰이크", maxMinutes: 5, grades: ["5"] },
        { id: "fruit-skewer", name: "과일 꼬치", maxMinutes: 10, grades: ["5"] },
        { id: "tamago-sandwich", name: "타마고 샌드위치", maxMinutes: 15, grades: ["5"] },
        { id: "potato-salad", name: "일본식 감자샐러드", maxMinutes: 25, grades: ["5"] },
        { id: "tuna-rice-ball", name: "참치마요 주먹밥", maxMinutes: 5, grades: ["6"] },
        { id: "egg-soup", name: "중식 계란국", maxMinutes: 10, grades: ["6"] },
        { id: "rolled-omelette", name: "달달한 일본식 계란말이", maxMinutes: 15, grades: ["6"] },
        { id: "tuna-seaweed-soup", name: "참치미역국", maxMinutes: 20, grades: ["6"] },
        { id: "pot-rice", name: "냄비 밥 짓기", maxMinutes: 40, grades: ["6"] }
      ].map(activity => ({
        ...activity,
        studentQR: `./assets/qr-cooking-${activity.id}.png`,
        url: `https://gmlduqzhd123-lab.github.io/cooking-/#recipe=${encodeURIComponent(activity.name)}`
      }))
    }
  },
  "asian-game": {
    grade: {
      label: "초등 1~6학년 · 양궁 활동 기준",
      values: elementaryGrades,
      source: "https://gmlduqzhd123-lab.github.io/Asian-Game/"
    },
    duration: {
      label: "수업 흐름 타이머 · 40분",
      short: "40분",
      source: "https://gmlduqzhd123-lab.github.io/Asian-Game/",
      activities: [{ name: "수업 흐름 타이머", maxMinutes: 40 }]
    }
  },
  history: {
    preparation: { label: "함께 탐험할 정거장을 정하고, 이어서 활동할 때는 학생이 저장한 이어하기 코드를 준비하게 하세요.", source: "https://gmlduqzhd123-lab.github.io/History/#classroom" },
    grade: { label: "초등 5학년 · 2학기 사회", values: ["5"], source: "https://github.com/gmlduqzhd123-lab/History#readme" },
    duration: {
      label: "정거장 1개 · 약 20~25분",
      short: "20~25분",
      source: "https://github.com/gmlduqzhd123-lab/History#readme",
      activities: [{ name: "정거장 1개", timeLabel: "약 20~25분", maxMinutes: 25 }]
    }
  },
  halloween: {
    grade: { label: "초등 1~6학년 · 학년군 선택", values: elementaryGrades, source: "https://gmlduqzhd123-lab.github.io/Halloween/" },
    duration: {
      label: "수업 유형 · 10·20·40분 선택",
      short: "10~40분",
      source: "https://gmlduqzhd123-lab.github.io/Halloween/",
      activities: [
        { name: "아침·종례 핵심 활동", maxMinutes: 10 },
        { name: "안전 수업", maxMinutes: 20 },
        { name: "창체 안전 수업", maxMinutes: 40 }
      ]
    }
  },
  "heart-connecting": {
    grade: { label: "초등 고학년", values: ["upper"], source: "https://gmlduqzhd123-lab.github.io/Heart-Connecting/" },
    duration: {
      label: "모둠 활동 전 상황 연습 · 약 2분",
      short: "약 2분",
      source: "https://gmlduqzhd123-lab.github.io/Heart-Connecting/",
      activities: [{ name: "모둠 활동 전 상황 연습", timeLabel: "약 2분", maxMinutes: 2 }]
    }
  },
  bingo: {
    grade: { label: "초등 1~6학년 · 학년군별 문제 세트", values: elementaryGrades, source: "https://gmlduqzhd123-lab.github.io/Bingo/" }
  },
  worms: {
    grade: { label: "초등 4~6학년 권장 · 각도", values: ["4", "5", "6"], source: "https://gmlduqzhd123-lab.github.io/Worms/", recommended: true }
  },
  thinking: {
    grade: { label: "초등 3학년 권장 · 단위분수 비교", values: ["3"], source: "https://gmlduqzhd123-lab.github.io/Thinking/", recommended: true },
    duration: {
      label: "짝 토론 타이머 · 30초",
      source: "https://gmlduqzhd123-lab.github.io/Thinking/"
    }
  },
  "vibe-for-u": {
    preparation: { label: "교사 수업 준비에서 학년과 체험 모드를 골라 주세요.", source: "https://gmlduqzhd123-lab.github.io/Vibe-for-U/#/prepare" },
    grade: {
      label: "초등 5~6학년 / 3~4학년은 쉬운 모드",
      values: ["3", "4", "5", "6"],
      source: "https://github.com/gmlduqzhd123-lab/Vibe-for-U#readme"
    },
    duration: {
      label: "학생 체험 · 3분 / 5~6학년 수업안 · 40분씩 8차시",
      short: "3분 또는 40분",
      source: "https://github.com/gmlduqzhd123-lab/Vibe-for-U#readme",
      activities: [
        { id: "try", name: "학생 체험", maxMinutes: 3, grades: ["5", "6"], url: "https://gmlduqzhd123-lab.github.io/Vibe-for-U/#/try", studentQR: "./assets/qr-vibe-for-u-try.png" },
        { name: "수업안 1차시", maxMinutes: 40, grades: ["5", "6"] }
      ]
    }
  },
  "code-cart": {
    grade: {
      label: "초등 5~6학년 · 실과 성취기준 연계",
      values: ["5", "6"],
      source: "https://gmlduqzhd123-lab.github.io/Code-Cart/"
    }
  },
  "math-marvel": {
    grade: {
      label: "초등 1~6학년 · 학년군 선택",
      values: elementaryGrades,
      source: "https://gmlduqzhd123-lab.github.io/Math-Marvel/"
    },
    duration: {
      label: "문제 풀이 제한 시간 · 20·30·45초 선택",
      source: "https://gmlduqzhd123-lab.github.io/Math-Marvel/"
    }
  },
  "everything-class": {
    grade: {
      label: "초등 1~6학년 · 수업 영상 자료",
      values: elementaryGrades,
      source: "https://github.com/gmlduqzhd123-lab/Everything-Class#readme"
    },
    duration: {
      label: "수업 영상 길이 · 3분 이하 / 3분 초과~10분",
      short: "영상 10분 이하",
      source: "https://gmlduqzhd123-lab.github.io/Everything-Class/",
      activities: [
        { name: "짧은 수업 영상", timeLabel: "3분 이하", maxMinutes: 3 },
        { name: "수업 영상", timeLabel: "3분 초과~10분", maxMinutes: 10 }
      ]
    }
  },
  "teacher-game": {
    grade: { label: "초등 5~6학년 · 금융교육 수업안", values: ["5", "6"], source: "https://gmlduqzhd123-lab.github.io/teacher-game/" },
    duration: {
      label: "모의 투자 · 10분 / 전체 수업안 · 80분(2차시)",
      short: "10분 또는 80분",
      source: "https://gmlduqzhd123-lab.github.io/teacher-game/수업자료/건물주선생님_금융교육_지도안_활동지.docx",
      activities: [
        { name: "모의 투자", maxMinutes: 10 },
        { name: "금융교육 수업안 2차시", maxMinutes: 80 }
      ]
    }
  },
  "odyssey-run": {
    grade: {
      label: "저·중·고학년용 활동지",
      values: ["lower", "middle", "upper"],
      source: "https://github.com/gmlduqzhd123-lab/Odyssey-Run#readme"
    }
  },
  runrun: {
    grade: { label: "초등 1~6학년 권장", values: elementaryGrades, source: "https://gmlduqzhd123-lab.github.io/RunRun/", recommended: true },
    duration: {
      label: "경기 한 판 · 1분 이내 권장",
      short: "한 판 1분 이내",
      source: "https://gmlduqzhd123-lab.github.io/RunRun/",
      recommended: true,
      activities: [{ name: "경기 한 판", timeLabel: "1분 이내", maxMinutes: 1 }]
    }
  },
  "rollin-thunder": {
    grade: { label: "초등 1~6학년 권장", values: elementaryGrades, source: "https://www.rollinthunder.net/", recommended: true },
    duration: {
      label: "레이스 한 판 · 1분 이내 권장",
      short: "한 판 1분 이내",
      source: "https://www.rollinthunder.net/",
      recommended: true,
      activities: [{ name: "레이스 한 판", timeLabel: "1분 이내", maxMinutes: 1 }]
    }
  },
  "life-photo": {
    grade: { label: "초등 1~6학년 권장", values: elementaryGrades, source: "https://gmlduqzhd123-lab.github.io/Life-Photo/", recommended: true },
    duration: {
      label: "모둠별 촬영과 꾸미기 · 10분 권장",
      short: "모둠당 10분",
      source: "https://gmlduqzhd123-lab.github.io/Life-Photo/",
      recommended: true,
      activities: [{ name: "모둠별 촬영과 꾸미기", maxMinutes: 10 }]
    }
  },
  destiny: {
    grade: { label: "초등 3~6학년 권장", values: ["3", "4", "5", "6"], source: "https://gmlduqzhd123-lab.github.io/destiny/", recommended: true },
    duration: {
      label: "카드 만들고 읽기 · 10분 권장",
      short: "10분",
      source: "https://gmlduqzhd123-lab.github.io/destiny/",
      recommended: true,
      activities: [{ name: "카드 만들고 읽기", maxMinutes: 10 }]
    }
  },
  "writing-room": {
    grade: { label: "초등 3~6학년 권장", values: ["3", "4", "5", "6"], source: "https://write.ssamuniverse.com/", recommended: true },
    duration: {
      label: "글 한 편 쓰고 고치기 · 40분 권장",
      short: "40분",
      source: "https://write.ssamuniverse.com/",
      recommended: true,
      activities: [{ name: "글 한 편 쓰고 고치기", maxMinutes: 40 }]
    }
  },
  acapella: {
    grade: { label: "초등 3~6학년 권장", values: ["3", "4", "5", "6"], source: "https://gmlduqzhd123-lab.github.io/Acapella/", recommended: true },
    duration: {
      label: "파트별 녹음과 발표 · 40분 권장",
      short: "40분",
      source: "https://gmlduqzhd123-lab.github.io/Acapella/",
      recommended: true,
      activities: [{ name: "파트별 녹음과 발표", maxMinutes: 40 }]
    }
  },
  "art-gallery": {
    preparation: { label: "전시를 연 뒤 학생에게 전시 코드 숫자 6자리를 알려 주세요.", source: "https://gallery.ssamuniverse.com/guide" },
    grade: { label: "초등 1~6학년 권장", values: elementaryGrades, source: "https://gallery.ssamuniverse.com/", recommended: true },
    duration: {
      label: "전시 둘러보고 감상 나누기 · 40분 권장",
      short: "40분",
      source: "https://gallery.ssamuniverse.com/",
      recommended: true,
      activities: [{ name: "전시 둘러보고 감상 나누기", maxMinutes: 40 }]
    }
  },
  "yeosu-2050": {
    grade: { label: "교실 탐험 · 초등 3~6학년 권장", values: ["3", "4", "5", "6"], source: "https://gmlduqzhd123-lab.github.io/2050ys/?class=1&sites=ABCDE", recommended: true },
    duration: {
      label: "교실 탐험 · 40분 권장",
      short: "40분",
      source: "https://gmlduqzhd123-lab.github.io/2050ys/?class=1&sites=ABCDE",
      recommended: true,
      activities: [{ name: "교실 탐험", maxMinutes: 40 }]
    }
  },
  "voca": {
    grade: { label: "초등 3~6학년 · 학년 선택", values: ["3", "4", "5", "6"], source: "https://voca.ssamuniverse.com/classroom/" }
  },
  "writing-contest": {
    preparation: { label: "교사 계정으로 학급과 대회를 만들고 학생에게 참가 코드와 개인 입장번호를 알려 주세요.", source: "https://writing-contest-ys.vercel.app/" },
    grade: { label: "초등 3~6학년", values: ["3", "4", "5", "6"], source: "https://gmlduqzhd123-lab.github.io/YScode/" }
  },
  "math-bridge": {
    grade: { label: "초등 3~6학년", values: ["3", "4", "5", "6"], source: "https://gmlduqzhd123-lab.github.io/Math-Bridge/" }
  },
  "moonlight-voyage": {
    grade: { label: "초등 1~6학년 · 학년군 선택", values: elementaryGrades, source: "https://gmlduqzhd123-lab.github.io/Splender/" },
    duration: {
      label: "40분 수업 예시",
      short: "40분",
      source: "https://gmlduqzhd123-lab.github.io/Splender/",
      activities: [{ name: "40분 수업 예시", maxMinutes: 40 }]
    }
  },
  "voca-pang": {
    grade: { label: "초등 3~6학년 · 단어장 선택", values: ["3", "4", "5", "6"], source: "https://gmlduqzhd123-lab.github.io/VocaPang/" }
  },
  "grade-review": {
    grade: { label: "초등 1~2학년 · 학년 선택", values: ["1", "2"], source: "https://gmlduqzhd123-lab.github.io/Grade-2/" }
  },
  "urimal": {
    grade: { label: "초등 1~6학년", values: elementaryGrades, source: "https://gmlduqzhd123-lab.github.io/YScode/" }
  },
  "typo-monster": {
    grade: { label: "초등 1~6학년", values: elementaryGrades, source: "https://gmlduqzhd123-lab.github.io/YScode/" }
  },
  "four-cuts": {
    grade: { label: "초등 5학년 · 국어", values: ["5"], source: "https://gmlduqzhd123-lab.github.io/Korean-5-Grade-Comic/" },
    duration: {
      label: "한 차시 수업 예시 · 40분",
      short: "40분",
      source: "https://gmlduqzhd123-lab.github.io/Korean-5-Grade-Comic/",
      activities: [{ name: "한 차시 수업 예시", maxMinutes: 40 }]
    }
  },
  "math-comic": {
    grade: { label: "초등 5학년 · 수학", values: ["5"], source: "https://gmlduqzhd123-lab.github.io/Math-Comic-Book/" }
  }
};

const classroomLessonTemplates = [
  {
    name: "초등 3학년 독서 활동",
    steps: ["reading-forest:empathy-34-question", "reading-forest:courage-34-writing"],
    plan: {
      grade: "초등 3학년",
      materials: "미리 읽은 책, 글을 쓸 기기, 책숲 학생 계정",
      closingQuestion: "인물의 마음을 짐작하는 데 도움이 된 장면은 무엇인가요?",
      prepMinutes: 3,
      closingMinutes: 2
    }
  },
  {
    name: "초등 5학년 실과 과일 간식",
    steps: ["cooking:banana-shake", "cooking:fruit-skewer"],
    plan: {
      grade: "초등 5학년",
      materials: "레시피에 맞는 재료, 믹서, 꼬치, 위생용품",
      closingQuestion: "두 가지 간식을 만들 때 공통으로 지킨 위생 수칙은 무엇인가요?",
      prepMinutes: 5,
      closingMinutes: 5
    }
  },
  {
    name: "초등 3~4학년 수학 마블 복습",
    steps: ["math-marvel"],
    plan: {
      grade: "초등 3~4학년",
      materials: "전자칠판이나 모둠 기기, 문제 풀이를 적을 종이",
      directions: "게임 준비에서 3~4학년과 문제 풀이 제한 시간 45초를 고릅니다. 10분 동안 나온 문제를 함께 복습합니다.",
      closingQuestion: "오늘 푼 문제에서 다시 써 보고 싶은 풀이 방법은 무엇인가요?",
      assignedMinutes: 10,
      prepMinutes: 3,
      closingMinutes: 2
    }
  },
  {
    name: "초등 5학년 사회 역사 정거장 탐구",
    steps: ["history"],
    plan: {
      grade: "초등 5학년",
      materials: "탐험할 정거장, 유물을 보고 기록할 기기나 종이",
      directions: "역사 정거장 한 곳에서 유물을 관찰하고 단서를 모읍니다. 원본 안내의 정거장 1개 예상 시간은 약 20~25분입니다.",
      closingQuestion: "유물의 어떤 특징이 그 시대를 설명하는 단서가 되었나요?",
      assignedMinutes: 25,
      prepMinutes: 5,
      closingMinutes: 5
    }
  },
  {
    name: "초등 3~4학년 화재 대피 안전교육",
    steps: ["fire-safety"],
    plan: {
      grade: "초등 3~4학년",
      materials: "전자칠판 또는 모둠별 기기, 교실에서 대피할 경로",
      directions: "선생님 도구에서 ‘3분모드 시작’을 누릅니다. 체험 후 우리 교실의 대피 경로를 짚어 봅니다.",
      closingQuestion: "우리 교실에서 대피할 때 가장 먼저 확인할 것은 무엇인가요?",
      assignedMinutes: 3,
      prepMinutes: 3,
      closingMinutes: 4
    }
  }
];

// Shown on the card only when an app needs a sign-in or password first, or is not finished yet.
const cardNotices = {
  "sweat-expedition": "모둠 비밀번호",
  "reading-forest": "교사 로그인",
  "rollin-thunder": "교사 로그인",
  "art-gallery": "교사 로그인",
  "writing-contest": "교사 로그인",
  "thinking": "개발판",
  "hwp": "시험판",
  "acapella-maker": "시험판"
};

const usageConditions = [
  {
    key: "account-free",
    label: "가입 없이 시작",
    apps: {
      "escape-class": "연습 모드 가입 없이 시작",
      "tidy-up": "가입 없이 시작 · 이름이나 별명은 기기에 저장",
      "vibe-for-u": "학생 모드 가입 없이 시작",
      "math-survival": "가입 없이 시작",
      "history": "새 탐험은 가입 없이 시작",
      "code-cart": "가입 없이 시작",
      "fire-safety": "가입 없이 시작",
      "art-gallery": "학생은 전시 코드로 가입 없이 관람",
      "voca": "가입 없이 시작 · 별명 사용",
      "math-bridge": "가입 없이 시작",
      "moonlight-voyage": "가입 없이 시작",
      "yeosu-2050": "가입 없이 시작",
      "voca-pang": "가입 없이 시작",
      "grade-review": "가입 없이 시작 · 기록은 기기에 저장",
      "urimal": "가입 없이 시작 · 기록은 기기에 저장",
      "typo-monster": "가입 없이 읽기",
      "four-cuts": "가입 없이 읽기",
      "math-comic": "가입 없이 읽기",
      "last-broad": "가입 없이 시작",
      "file-tuk": "가입 없이 이용 · 파일은 기기에서만 처리",
      "school-work": "가입 없이 이용",
      "school-free": "가입 없이 이용 · 파일은 기기에서만 처리",
      "old-game": "가입 없이 시작",
      "cooking": "가입 없이 시작 · 즐겨찾기와 식단은 브라우저에 저장",
      "ysk-food": "가입 없이 이용",
      "asian-game": "가입 없이 시작",
      "halloween": "가입 없이 시작",
      "translation": "가입 없이 이용",
      "heart-connecting": "가입 없이 시작 · 기록은 기기에 저장",
      "runrun": "가입 없이 시작",
      "bingo": "가입 없이 시작 · 실시간 방은 방 코드 필요",
      "math-marvel": "가입 없이 시작",
      "everything-class": "가입 없이 영상 재생",
      "for-teacher": "가입 없이 이용",
      "padlet": "가입 없이 이용 · 자료는 브라우저에서 처리",
      "making-film": "가입 없이 시작 · 프로젝트는 브라우저에 저장",
      "teacher-game": "가입 없이 시작",
      "destiny": "가입 없이 시작",
      "hand-free-game": "가입 없이 시작",
      "worms": "가입 없이 시작",
      "odyssey-run": "가입 없이 시작",
      "life-photo": "가입 없이 시작 · 사진은 기기에서만 처리",
      "volleyball": "가입 없이 이용",
      "lesson-plan": "가입 없이 찾아보기 · 다운로드 인증은 비밀번호 필요",
      "nicehelperys": "가상 학급은 가입 없이 체험 · 계정 백업은 로그인 필요",
      "shookshok": "PC 설치 후 가입 없이 사용"
    }
  },
  {
    key: "teacher-setup",
    label: "교사 준비 필요",
    apps: {
      "sweat-expedition": "모둠 비밀번호 필요",
      "reading-forest": "학급 활동 시 교사 로그인과 학생 계정 준비",
      "rollin-thunder": "교사 로그인",
      "art-gallery": "교사가 Google로 로그인해 전시 만들기",
      "writing-contest": "교사 계정과 학생 참가 코드 준비",
      "shookshok": "수업 전에 교사 PC에 설치"
    }
  },
  {
    key: "group-device",
    label: "모둠당 기기 한 대",
    apps: { "escape-class": "모둠당 기기 1대" }
  }
];

const relatedTopicKeywords = {
  수학: ["구구단", "곱셈", "나눗셈", "덧셈", "뺄셈", "연산", "도형"],
  영어: ["영어 단어", "파닉스", "알파벳", "스펠링"],
  국어: ["받아쓰기", "맞춤법", "글쓰기", "독후감", "일기"],
  체육: ["준비운동", "스트레칭", "피구", "축구", "농구", "발야구", "운동회"],
  음악: ["리코더", "동요", "합주"],
  미술: ["그리기", "색칠", "작품 감상"],
  사회: ["역사", "유물", "문화재", "한국사", "임진왜란"],
  "실과·안전": ["실과", "안전교육", "대피 훈련", "지진"],
  "학급 운영": ["학급회의", "모둠 편성", "1인 1역", "친구 관계"],
  "교사 업무": ["생기부", "생활기록부", "가정통신문", "알림장", "공문"]
};
