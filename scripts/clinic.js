// 훅 진입점: stdin의 이벤트 JSON을 보고 systemMessage를 출력한다.
const fs = require('fs');
const os = require('os');
const path = require('path');
const messages = require('./messages');

const MINUTE = 60 * 1000;
const BREAK_GAP = 15 * MINUTE; // 이보다 오래 조용하면 쉰 것으로 본다
const HOURLY = 60 * MINUTE;
const COOLDOWN = 10 * MINUTE; // 직전 안내 후 긴 작업 안내를 쉬는 시간

const dataDir = process.env.CLAUDE_PLUGIN_DATA || path.join(os.tmpdir(), 'dr-owls-clinic');
const stateFile = path.join(dataDir, 'state.json');

// 요청이 오래 걸릴지 추측한다. 신호: 긴 글, 작업 키워드(서로 다른 것마다 1개)
function countSignals(prompt) {
  const words = prompt.match(/구현|전체|테스트|리팩토링|분석|만들어|\b(?:implement|refactor|test|build|analy[sz]e)/gi) || [];
  return (prompt.length >= 200 ? 1 : 0) + new Set(words.map((w) => w.toLowerCase())).size;
}

// 마지막 이벤트 이후 흐른 시간을 작업 시간에 더한다.
function addWork(state, time) {
  state.worked = (state.worked || 0) + (state.lastSeen ? time - state.lastSeen : 0);
  state.lastSeen = time;
}

// state를 갱신하고, 보여줄 문구가 있으면 돌려준다.
function handle(input, now, state, lang = 'ko') {
  const text = messages[lang];
  const time = now.getTime();
  const notice = (message) => {
    state.lastNotice = time;
    return message;
  };

  // 설치 직후 훅은 없어서, 인사한 적 없는 첫 이벤트에 환영 인사를 한다.
  if (input.hook_event_name === 'SessionStart') {
    const today = now.toLocaleDateString('sv'); // 로컬 날짜 YYYY-MM-DD
    if (state.greeted === today) return null;
    const message = state.greeted ? text.greeting : text.welcome;
    state.greeted = today;
    return notice(message);
  }

  if (input.hook_event_name === 'Stop') {
    addWork(state, time); // Claude가 일한 시간은 휴식이 아니다
    return null;
  }

  if (input.hook_event_name !== 'UserPromptSubmit') return null;

  if (state.lastSeen && time - state.lastSeen > BREAK_GAP) {
    state.worked = 0;
    state.lastSeen = time;
  }
  addWork(state, time);

  const prompt = (input.prompt || '').trim();
  if (prompt.startsWith('/')) return null;

  if (!state.greeted) {
    state.greeted = now.toLocaleDateString('sv');
    return notice(text.welcome);
  }

  if (state.worked >= HOURLY) {
    state.worked = 0;
    state.catTurn = !state.catTurn; // 박사 → 냥조교 → 박사 …
    return notice(state.catTurn ? text.owlHourly : text.catHourly);
  }

  const signals = countSignals(prompt);
  if (!signals || time - (state.lastNotice || 0) < COOLDOWN) return null;
  return notice(signals === 1 ? text.close : text.minute);
}

function pickLang() {
  const forced = process.env.DR_OWL_LANG;
  if (forced === 'ko' || forced === 'en') return forced;
  return Intl.DateTimeFormat().resolvedOptions().locale.startsWith('ko') ? 'ko' : 'en';
}

function loadState() {
  try {
    return JSON.parse(fs.readFileSync(stateFile, 'utf8')) || {};
  } catch {
    return {}; // 파일이 없거나 깨졌으면 새로 시작
  }
}

if (require.main === module) {
  const input = JSON.parse(fs.readFileSync(0, 'utf8'));
  const state = loadState();
  const message = handle(input, new Date(), state, pickLang());
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(stateFile, JSON.stringify(state));
  if (message) console.log(JSON.stringify({ systemMessage: message }));
}

module.exports = { handle };
