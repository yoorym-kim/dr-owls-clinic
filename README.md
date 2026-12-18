# 🦉 Dr. Owl's Clinic (부엉 박사의 진료소)

당신의 건강은 소중해요, 개발자님.
[Claude Code](https://claude.com/claude-code)를 쓰는 동안 부엉 박사와 냥조교가 눈·목·허리를 챙겨 주는 훅 플러그인이에요.

[English](README.en.md)

## 언제 나오나요

| 상황 | 안내 |
|---|---|
| 하루 첫 세션 | 부엉 박사의 인사와 짧은 눈운동 |
| 오래 걸릴 것 같은 일을 맡길 때 | 20초 눈 감기 또는 1분 루틴 (직전 안내 후 10분은 조용) |
| 작업 시간 60분 | 부엉 박사의 눈운동과 냥조교의 기지개가 번갈아 |

- "오래 걸릴 일"은 요청 내용으로 추측해요. 200자 이상이거나 `구현`, `전체`, `테스트`, `리팩토링`, `분석`, `만들어`, `implement`, `refactor`, `test`, `build`, `analyze`가 있으면 긴 일로 봐요. 틀릴 수 있어요.
- 15분 넘게 조용하면 쉰 것으로 보고 작업 시간을 0부터 다시 세요.
- 훅은 요청을 보낼 때 실행돼서 정각에 알람이 울리지는 않아요.
- 안내는 화면에만 보이고 Claude의 컨텍스트에는 들어가지 않아요.

## 설치

[Node.js](https://nodejs.org)가 필요해요. Claude Code 안에서 실행하세요.

```
/plugin marketplace add yoorym-kim/dr-owls-clinic
/plugin install dr-owls-clinic@dr-owls-clinic
```

## 언어

시스템 언어가 한국어면 한국어, 아니면 영어로 나와요. 환경 변수 `DR_OWL_LANG=ko` 또는 `en`으로 바꿀 수 있어요.

## 주의

일반적인 휴식 안내예요. 의학적 진단이나 치료가 아니에요. 통증이나 시력 이상이 있으면 진료를 받으세요.

## 라이선스

MIT
