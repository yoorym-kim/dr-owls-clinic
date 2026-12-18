const test = require('node:test');
const assert = require('node:assert');
const { execFileSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { handle } = require('../scripts/clinic');
const { ko, en } = require('../scripts/messages');

// 이미 환영 인사를 받은 사용자
const old = () => ({ greeted: '2026-12-01' });
const at = (min) => new Date(2026, 11, 18, 9, min);
const start = { hook_event_name: 'SessionStart' };
const stop = { hook_event_name: 'Stop' };
const ask = (prompt) => ({ hook_event_name: 'UserPromptSubmit', prompt });

test('인사는 하루에 한 번', () => {
  const state = old();
  assert.strictEqual(handle(start, at(0), state), ko.greeting);
  assert.strictEqual(handle(start, at(360), state), null);
  assert.strictEqual(handle(start, new Date(2026, 11, 19, 9), state), ko.greeting);
});

test('신호 수에 따라 조용 / 눈 감기 / 1분 루틴', () => {
  assert.strictEqual(handle(ask('커밋해줘'), at(0), old()), null);
  assert.strictEqual(handle(ask('이 함수 분석해줘'), at(0), old()), ko.close);
  assert.strictEqual(handle(ask('a'.repeat(200)), at(0), old()), ko.close);
  assert.strictEqual(handle(ask('전체 리팩토링 해줘'), at(0), old()), ko.minute);
  assert.strictEqual(handle(ask('build and test it'), at(0), old(), 'en'), en.minute);
  assert.strictEqual(handle(ask('the latest contest'), at(0), old()), null);
  assert.strictEqual(handle(ask('/test 전체'), at(0), old()), null);
});

test('안내 후 10분은 조용', () => {
  const state = old();
  assert.ok(handle(ask('분석해줘'), at(0), state));
  assert.strictEqual(handle(ask('분석해줘'), at(9), state), null);
  assert.ok(handle(ask('분석해줘'), at(10), state));
});

test('작업 60분마다 박사와 냥조교가 번갈아', () => {
  const state = old();
  const shown = [];
  for (let min = 0; min <= 180; min += 10) shown.push(handle(ask('응'), at(min), state));
  assert.deepStrictEqual(shown.filter(Boolean), [ko.owlHourly, ko.catHourly, ko.owlHourly]);
  assert.strictEqual(shown[6], ko.owlHourly);
});

test('15분 넘게 쉬면 처음부터', () => {
  const state = old();
  for (let min = 0; min <= 50; min += 10) handle(ask('응'), at(min), state);
  handle(ask('응'), at(66), state);
  assert.strictEqual(state.worked, 0);
});

test('Claude가 오래 일한 시간은 휴식이 아니다', () => {
  const state = old();
  handle(ask('응'), at(0), state);
  handle(stop, at(61), state);
  assert.strictEqual(handle(ask('응'), at(62), state), ko.owlHourly);
});

test('깨진 상태 파일이 있어도 동작', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'owl-'));
  fs.writeFileSync(path.join(dir, 'state.json'), '{broken');
  const out = execFileSync('node', [path.join(__dirname, '../scripts/clinic.js')], {
    input: JSON.stringify(start),
    env: { ...process.env, CLAUDE_PLUGIN_DATA: dir, DR_OWL_LANG: 'en' },
  });
  assert.strictEqual(JSON.parse(out).systemMessage, en.welcome);
  fs.rmSync(dir, { recursive: true });
});

test('설치 후 첫 이벤트에 환영 인사 한 번', () => {
  assert.strictEqual(handle(start, at(0), {}), ko.welcome);
  const state = {};
  assert.strictEqual(handle(ask('/reload-plugins'), at(0), state), null);
  assert.strictEqual(handle(ask('안녕'), at(1), state), ko.welcome);
  assert.strictEqual(handle(start, at(2), state), null);
});
