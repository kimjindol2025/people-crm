# people-crm

독립 인맥관리 앱 — FreeLang v11

포트: 43000

## 실행

```
npm install
node fl-front-build.js
node runtime/bootstrap.js run _app.fl
```

## 라우트

- `/` — 홈 대시보드
- `/people` — 사람 목록
- `/people/:id` — 상세 + 타임라인
- `/remind` — 연락주기 대시보드
