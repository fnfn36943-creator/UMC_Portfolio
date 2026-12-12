# UMC Portfolio 기여 가이드

## 이슈와 브랜치

기능이나 버그 단위로 이슈를 열고, 목표와 완료 기준을 적는다. 버그에는 재현 순서, 기대 동작, 실제 동작과 실행 환경을 포함한다.

기본 브랜치는 `main`이다. 새 작업은 최신 원격 기준으로 시작하고, 브랜치 이름은 `codex/<이슈 번호>-<영문 요약>`으로 정한다. 아래는 #1의 예시다.

```sh
git fetch origin
git switch -c codex/1-liquid-glass-portfolio origin/main
```

## 커밋

- 하나의 커밋에는 함께 검토하거나 되돌릴 수 있는 변경을 담는다.
- 제목은 동사로 시작하고 변경 대상과 의도를 간결하게 적는다. 예를 들어 `Hide arrow tips until the shaft finishes drawing`처럼 작성한다.
- 의존성을 변경하면 `package.json`과 `package-lock.json`을 함께 반영한다. 빌드 결과물, 로컬 환경 파일과 인증 정보는 커밋에서 제외한다.

## PR 작성과 검증

Node.js 24 환경의 새 체크아웃에서 다음 명령을 실행한다.

```sh
npm ci
npm run lint
npm run build
git diff --check origin/main...HEAD
```

1. 작업 브랜치를 `git push -u origin HEAD`로 올리고 `main`을 대상으로 초안 PR을 만든다.
2. 제목에는 변경의 핵심을 적고 본문에는 배경, 변경 사항, 재현 방법, 검증 결과와 미확인 항목을 적는다. UI 변경은 확인한 화면 너비와 모션 설정을 함께 기록한다.
3. 병합으로 완료되는 이슈는 `Closes #1` 형식으로 연결한다. 후속 작업은 `Refs #2`처럼 참조해 열린 상태를 유지한다.
4. 변경 범위에 따라 [출시 QA 기준](docs/phase_5.md)을 확인하고 검토 준비가 끝나면 초안을 해제한다. 검토 의견을 반영한 뒤 기본적으로 Squash and merge를 사용한다.
5. 병합 후 원격 `main`에서 결과를 확인하고 완료된 작업 브랜치를 정리한다. 공유 브랜치의 기록은 강제 푸시로 덮어쓰지 않는다.
