<div align="center">

# 한종훈 · Game Client Programmer Portfolio

**빠른 프로토타이핑 · 책임 분리 아키텍처 · 팀 개발 환경 개선으로 손맛을 구현하는 Unity / C# 클라이언트 프로그래머**

[![Live Web Portfolio](https://img.shields.io/badge/Live_Web_Portfolio-duckbaee.github.io%2FPortfolio-111317?style=for-the-badge)](https://duckbaee.github.io/Portfolio)
[![Portfolio PDF](https://img.shields.io/badge/Portfolio_PDF-Download_/_View-1d4ed8?style=for-the-badge)](https://duckbaee.github.io/Portfolio/assets/pdf/HanJonghun_Gameplay_Portfolio.pdf)
[![Resume PDF](https://img.shields.io/badge/Resume_PDF-View-4b5162?style=for-the-badge)](https://duckbaee.github.io/Portfolio/assets/pdf/HanJonghun_Resume.pdf)

`Unity 6` `C#` `KCC` `URP` `FMOD` `Cinemachine` `Unity Behavior` `UI Toolkit` `C# Socket` `SQLite`

<br>

<a href="https://duckbaee.github.io/Portfolio">
  <img src="assets/images/distoria-hero.jpg" alt="디스토리아 대표 인게임 화면" width="84%" />
</a>

</div>

---

## 핵심 성과 · 구조화 요약

| 영역 | 성과 · 구조화 | 맥락 |
| :--- | :--- | :--- |
| **책임 분리 · 아키텍처 구조화** | **KCC 액션(OCP) · 3단 피벗 · 5단 Additive 씬 · 3계층 세이브** | 디스토리아 코어 아키텍처 · 두두두잇! 3단계 상태패턴 · AR 5직업 공용 Graph |
| **렌더링 최적화 (Unity 6 실측)** | **Draw Call -67.5%** (`13.5k → 4.4k`) · **GPU Frame Time -62.3%** (`17.29 → 6.52ms`) | 디스토리아 Stage01 · Shadow `-75.2%` · View_0 GC `232B → 0B` |
| **빠른 피드백 루프** | **1시간 45분** (`14:14 → 15:59`) | 디스토리아 정기 빌드 샷건 반동·시야 흔들림 분리 수정 및 공유 |
| **기획팀 제작 환경 조기 구축** | **7일** (`9/7 → 9/14`, 익일 레벨 착수) | 두두두잇! 로프 시연 → 수치 조절 UI·기본 씬·프리팹·가이드 전달 |
| **네트워크 패킷 최적화** | **-95% 절감** (10초 이동 `20회 → 1회`) | TCP 이동 동기화 · 0.5초 주기 현재 위치 → 클릭당 1회 목적지 전환 |
| **절차적 생성기 최적화** | **생성 시간 약 11배 단축** (`6.595s → 0.601s`, 당시 측정) | Unity Room Editor · AABB Broad Phase · 회귀 검사 `40/40 PASS` |

---

## 수록 프로젝트 인덱스

| 구분 | 프로젝트 | 역할 · 규모 | 핵심 구조화 · 성과 및 핵심 코드 딥링크 |
| :---: | :--- | :--- | :--- |
| **Featured** | [**디스토리아 (DISTORIA)**](https://duckbaee.github.io/Portfolio/#project=distoria) | 클라 · PM (16인 · 스토브 출시) | KCC 액션 분리 · 4단 스프링 반동 · 3단 피벗 · 5단 Additive 씬 · FMOD 임포터 · URP 최적화<br>[`PlayerActionController.cs`](https://github.com/DuckBaee/Distoria-Client/blob/629a505f5ae2b8217fe85b0458201657d5dc7c45/Source/PlayerAction/PlayerActionController.cs#L13-L60) · [`Recoil.cs`](https://github.com/DuckBaee/Distoria-Client/blob/629a505f5ae2b8217fe85b0458201657d5dc7c45/Evolution/Recoil/03_Polish_67ccf12b/Recoil.cs#L159-L183) · [저장소](https://github.com/DuckBaee/Distoria-Client) · [스토브](https://store.onstove.com/games/102916) |
| **Featured** | [**두두두잇! (DoDoDoIt!)**](https://duckbaee.github.io/Portfolio/#project=dododoit) | 클라 · TD (12인) | SpringJoint→고정 반경 스윙 · 3단계 상태패턴 · 로컬 내적 코너 탐지 · 7일 기획 키트<br>[`PlayerGrapplingState.cs`](https://github.com/DuckBaee/DoDoDoIt-Grappling/blob/3d8265d16dcb7ede1baae5de6f51b158994627f7/Evolution/RopeAction/02_Prototype02/PlayerGrapplingState.cs#L104-L147) · [`GrapplePointDetector.cs`](https://github.com/DuckBaee/DoDoDoIt-Grappling/blob/3d8265d16dcb7ede1baae5de6f51b158994627f7/Evolution/RopeAction/04_Release/Targeting/GrapplePointDetector.cs#L84-L133) · [저장소](https://github.com/DuckBaee/DoDoDoIt-Grappling) · [영상](https://www.youtube.com/watch?v=EDBNXEuXbkE) |
| **Featured** | [**AR 오토배틀러**](https://duckbaee.github.io/Portfolio/#project=ar-autobattler) | 1인 단독 개발 | AR 평면 배치 · 5직업 공용 Behavior Graph · Runtime Blackboard · 힐러 2단계 타깃 규칙<br>[`FindAllyWithLowestHealthRatio.cs`](https://github.com/DuckBaee/AR-Autobattler/blob/4273b9074544dbd65891bfe600c30313c10748e4/Source/AI/Actions/FindAllyWithLowestHealthRatio.cs) · [저장소](https://github.com/DuckBaee/AR-Autobattler) · [영상](https://www.youtube.com/watch?v=3WOTS8957QI) |
| **Featured** | [**TCP 이동 동기화**](https://duckbaee.github.io/Portfolio/#project=tcp-destination-sync) | 서버 · 클라 (2인) | C# `SocketAsyncEventArgs` · 목적지 이벤트 동기화(-95%) · Late Join ID 초기 생성<br>[`NetworkManager.cs`](https://github.com/DuckBaee/TCP-Destination-Sync/blob/71633c342a6cfc51446c04505cae916ed7c139cc/Source/Client/NetworkManager.cs#L30-L35) · [`Program.cs`](https://github.com/DuckBaee/TCP-Destination-Sync/blob/71633c342a6cfc51446c04505cae916ed7c139cc/Source/Server/Program.cs#L193-L211) · [저장소](https://github.com/DuckBaee/TCP-Destination-Sync) · [영상](https://www.youtube.com/watch?v=gHMwJ_-S5NI) |
| **Tool · AI** | [**Unity Room Editor**](https://duckbaee.github.io/Portfolio/#project=unity-room-editor) | AI 협업 개인 개발 | 절차적 맵 생성(DFS·복구) · AABB Broad Phase 최적화 · UI Toolkit 통합 편집 툴<br>[`PROJECT-HISTORY.md`](https://github.com/DuckBaee/Unity-Room-Editor/blob/main/docs/PROJECT-HISTORY.md) · [`OPTIMIZATION.md`](https://github.com/DuckBaee/Unity-Room-Editor/blob/main/docs/OPTIMIZATION.md) · [저장소](https://github.com/DuckBaee/Unity-Room-Editor) |
| **Data** | [**Soul Gemstone Data**](https://duckbaee.github.io/Portfolio/#project=soul-gemstone-data) | 데이터 · UI (3인) | JSON→SQLite `Book:Diary 1:N` 관계형 모델 · DB Row→C# 객체 그래프 복원<br>[`Classes.cs`](https://github.com/DuckBaee/SoulGemstone-Data/blob/main/Source/SQLite/Classes.cs#L7-L61) · [`DatabaseManager.cs`](https://github.com/DuckBaee/SoulGemstone-Data/blob/main/Source/SQLite/DatabaseManager.cs#L112-L232) · [저장소](https://github.com/DuckBaee/SoulGemstone-Data) |

---

## 확장형 구조 (신규 프로젝트 추가 대응)

* **데이터 주도 정적 웹 포트폴리오:** HTML/JS 수정 없이 `data/projects.json` 항목 1개 + 썸네일 추가만으로 웹 카드·필터·검색·상세 모달 자동 갱신
* 신규 프로젝트 추가 가이드: [HOW_TO_ADD_PROJECT.md](HOW_TO_ADD_PROJECT.md)
* 프로젝트 항목 템플릿: [templates/project-entry.template.json](templates/project-entry.template.json)
* 최신 포트폴리오 PDF: [assets/pdf/HanJonghun_Gameplay_Portfolio.pdf](assets/pdf/HanJonghun_Gameplay_Portfolio.pdf)
* 이력서 PDF: [assets/pdf/HanJonghun_Resume.pdf](assets/pdf/HanJonghun_Resume.pdf)

---

**Contact:** `duckbaee23@gmail.com` · `010-3436-7072` · [github.com/DuckBaee](https://github.com/DuckBaee)
