<div align="center">

# 한종훈 · Game Client Programmer Portfolio

**빠른 프로토타이핑과 책임 분리 아키텍처, 팀의 개발 환경 개선으로 손맛을 만드는 Unity / C# 클라이언트 프로그래머**

[![Live Web Portfolio](https://img.shields.io/badge/Live_Web_Portfolio-duckbaee.github.io%2FPortfolio-111317?style=for-the-badge)](https://duckbaee.github.io/Portfolio)
[![Portfolio PDF](https://img.shields.io/badge/Portfolio_PDF-Download_/_View-1d4ed8?style=for-the-badge)](https://duckbaee.github.io/Portfolio/assets/pdf/HanJonghun_Gameplay_Portfolio.pdf)
[![Resume PDF](https://img.shields.io/badge/Resume_PDF-View-4b5162?style=for-the-badge)](https://duckbaee.github.io/Portfolio/assets/pdf/HanJonghun_Resume.pdf)

`Unity 6` `C#` `KCC` `URP` `FMOD` `Cinemachine` `Unity Behavior` `UI Toolkit` `C# Socket` `SQLite`

</div>

---

## 핵심 정량 성과 요약

| 지표 | 성과 | 맥락 |
| :--- | :--- | :--- |
| **렌더링 최적화 (Unity 6 실측)** | **Draw Call -67.5%** (`13.5k → 4.4k`) · **GPU Frame Time -62.3%** (`17.29 → 6.52ms`) | 디스토리아 Stage01 · Shadow `-75.2%` · View_0 GC `232B → 0B` |
| **빠른 피드백 루프** | **1시간 45분** (`14:14 → 15:59`) | 디스토리아 정기 빌드 샷건 반동·시야 흔들림 분리 수정 및 공유 |
| **기획팀 제작 환경 조기 구축** | **7일** (`9/7 → 9/14`, 익일 레벨 제작 착수) | 두두두잇! 로프 시연 → 수치 조절 UI·기본 씬·프리팹·가이드 전달 |
| **네트워크 패킷 최적화** | **-95% 절감** (10초 이동 `20회 → 1회`) | TCP 이동 동기화 · 0.5초 주기 현재 위치 → 클릭당 1회 목적지 전환 |
| **절차적 생성기 최적화** | **생성 시간 약 11배 단축** (`6.595s → 0.601s`, 당시 측정) | Unity Room Editor · AABB Broad Phase · 회귀 검사 `40/40 PASS` |

---

## 수록 프로젝트 인덱스

| 구분 | 프로젝트 | 역할 · 규모 | 핵심 기술 및 검증 링크 |
| :---: | :--- | :--- | :--- |
| **Featured** | [**디스토리아 (DISTORIA)**](https://duckbaee.github.io/Portfolio/#project=distoria) | 클라 · PM (16인 · 스토브 출시) | KCC 액션 분리 · 4단 스프링 반동 · 3단 피벗 · 5단 Additive 씬 · FMOD 임포터 · URP 최적화 · [코드](https://github.com/DuckBaee/Distoria-Client) · [스토브](https://store.onstove.com/games/102916) |
| **Featured** | [**두두두잇! (DoDoDoIt!)**](https://duckbaee.github.io/Portfolio/#project=dododoit) | 클라 · TD (12인) | SpringJoint→고정 반경 스윙 · 3단계 상태패턴 · 로컬 내적 코너 탐지 · 기획 레벨 키트 · [코드](https://github.com/DuckBaee/DoDoDoIt-Grappling) · [영상](https://www.youtube.com/watch?v=EDBNXEuXbkE) |
| **Featured** | [**AR 오토배틀러**](https://duckbaee.github.io/Portfolio/#project=ar-autobattler) | 1인 단독 개발 | AR 평면 배치 · 5직업 공용 Behavior Graph · Runtime Blackboard · 힐러 2단계 타깃 규칙 · [코드](https://github.com/DuckBaee/AR-Autobattler) · [영상](https://www.youtube.com/watch?v=3WOTS8957QI) |
| **Featured** | [**TCP 이동 동기화**](https://duckbaee.github.io/Portfolio/#project=tcp-destination-sync) | 서버 · 클라 (2인) | C# `SocketAsyncEventArgs` · 목적지 이벤트 동기화(-95%) · Late Join 초기 생성 · [코드](https://github.com/DuckBaee/TCP-Destination-Sync) · [영상](https://www.youtube.com/watch?v=gHMwJ_-S5NI) |
| **Tool · AI** | [**Unity Room Editor**](https://duckbaee.github.io/Portfolio/#project=unity-room-editor) | AI 협업 개인 개발 | 절차적 맵 생성(DFS/백트래킹) · AABB Broad Phase · UI Toolkit 통합 편집 툴 · [코드](https://github.com/DuckBaee/Unity-Room-Editor) |
| **Data** | [**Soul Gemstone Data**](https://duckbaee.github.io/Portfolio/#project=soul-gemstone-data) | 데이터 · UI (3인) | JSON→SQLite `Book:Diary 1:N` 관계형 모델 · DB Row→C# 객체 그래프 복원 · [코드](https://github.com/DuckBaee/SoulGemstone-Data) |

---

## 확장형 구조 (향후 프로젝트 무제한 추가 대응)

이 저장소는 **데이터 주도 정적 웹 포트폴리오**로 구성되어 있습니다.
새로운 프로젝트를 추가할 때는 HTML/JS 수정 없이 `data/projects.json`에 항목 1개와 썸네일만 추가하면 웹 포트폴리오·필터·검색·상세 모달이 자동으로 갱신됩니다.

- 상세 추가 방법: [HOW_TO_ADD_PROJECT.md](HOW_TO_ADD_PROJECT.md)
- 프로젝트 템플릿: [templates/project-entry.template.json](templates/project-entry.template.json)
- 최신 포트폴리오 PDF: [assets/pdf/HanJonghun_Gameplay_Portfolio.pdf](assets/pdf/HanJonghun_Gameplay_Portfolio.pdf)
- 이력서 PDF: [assets/pdf/HanJonghun_Resume.pdf](assets/pdf/HanJonghun_Resume.pdf)

---

**Contact:** `duckbaee23@gmail.com` · `010-3436-7072` · [github.com/DuckBaee](https://github.com/DuckBaee)
