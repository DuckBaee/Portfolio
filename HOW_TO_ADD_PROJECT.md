# 새 프로젝트 · 개발기 추가 가이드

이 포트폴리오는 **HTML/CSS/JS를 수정하지 않고 JSON 데이터만 추가하면 자동으로 반영**되도록 설계되었습니다.

## 1. 새 프로젝트 추가 (3단계)

1. **이미지 넣기:** 대표 스크린샷(16:9 권장)이나 프로파일러 캡처를 `assets/images/` 폴더에 넣습니다.
2. **프로젝트 등록:** `templates/project-entry.template.json`을 복사해 `data/projects.json` 배열에 추가합니다.
   - `featured`: 메인 필터(`핵심 포트폴리오`)에 노출하려면 `true`
   - `order`: 낮을수록 상단에 표시 (`1`, `2`, `3`...)
   - `categories`: `gameplay`, `architecture`, `tool`, `ai`, `network`, `data` 중 복수 선택 가능
   - `cases`: `Problem → Solution & Trade-off → Metric` (P-A-S-M) 형식으로 작성
3. **푸시:** `git add . && git commit -m "feat: add <project>" && git push`  
   → GitHub Pages(`https://duckbaee.github.io/Portfolio`)에 1분 이내 자동 배포됩니다.

## 2. 새 개발기(Devlog) 추가

`data/devlogs.json` 배열 맨 위에 객체를 추가하면 **플레이하면서 바꾼 것들** 섹션과 프로젝트별 필터에 자동 반영됩니다.

## 3. 최신 포트폴리오 PDF · 이력서 교체

- 포트폴리오 PDF: `assets/pdf/HanJonghun_Gameplay_Portfolio.pdf` 파일만 덮어쓰기
- 이력서 PDF: `assets/pdf/HanJonghun_Resume.pdf` 파일만 덮어쓰기

## 4. 로컬 미리보기

```bash
python -m http.server 8080
# 브라우저에서 http://localhost:8080 접속
```
