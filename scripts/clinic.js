// 훅 진입점: stdin의 이벤트 JSON을 보고 systemMessage를 출력한다.
const fs = require('fs');
const os = require('os');
const path = require('path');
const messages = require('./messages');

const dataDir = process.env.CLAUDE_PLUGIN_DATA || path.join(os.tmpdir(), 'dr-owls-clinic');
const stateFile = path.join(dataDir, 'state.json');

// state를 갱신하고, 보여줄 문구가 있으면 돌려준다.
function handle(input, now, state) {
  if (input.hook_event_name === 'SessionStart') {
    const today = now.toLocaleDateString('sv'); // 로컬 날짜 YYYY-MM-DD
    if (state.greeted === today) return null;
    state.greeted = today;
    return messages.ko.greeting;
  }
  return null;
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
  const text = handle(input, new Date(), state);
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(stateFile, JSON.stringify(state));
  if (text) console.log(JSON.stringify({ systemMessage: text }));
}

module.exports = { handle };
