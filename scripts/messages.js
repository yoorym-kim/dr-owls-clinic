// 글자 그림과 안내 문구.
// 부엉 박사: 근엄하고 인자한 할아버지. 냥조교: 까칠하고 껄렁껄렁, 촐싹촐싹.
const art = (s) => s.replace(/^\n/, '');

const owl = art(String.raw`
   ,___,
   (O,O)
   /)_)
  --""--`);

const sleepyOwl = art(String.raw`
   ,___,
   (-,-)
   /)_)
  --""--`);

const cat = art(String.raw`
   /\_/\
  ( -.o )
   > ^ <`);

const block = (picture, text) => `\n${picture}\n${text}`;

module.exports = {
  ko: {
    welcome: block(owl, `부엉 박사: 오호, 새 환자, 아니 새 친구가 왔구먼! 반갑네. (부엉부엉)
  나는 자네 눈을 돌볼 부엉 박사라네. 옆의 냥조교가 기지개를 맡지.
  첫 만남이니 먼 곳을 20초만 바라보고 시작해 보게나.`),
    greeting: block(owl, `부엉 박사: 오, 오늘도 와주었군! 환영하네. (부엉부엉)
  눈 건강은 좀 어떤가? 자네를 위해 간단한 눈운동을 준비했다네.
  1. 눈을 천천히 10번 깜빡이게.
  2. 창밖처럼 먼 곳을 20초 바라보게.
  자, 그럼 시작해 보게나.`),
    close: block(sleepyOwl, `부엉 박사: 일을 맡겼으니 자네 눈도 잠시 쉬어야지. (부엉)
  지그시 눈을 감고 20초만 있어 보게나.`),
    minute: block(owl, `부엉 박사: 허허, 시간이 좀 걸릴 일이로군. 1분만 내게 주게. (부엉부엉)
  1. 눈을 감고 20초 쉬게.
  2. 눈동자를 천천히 좌우, 위아래로 굴리게.
  3. 턱을 살짝 당기고 어깨를 크게 돌리게.
  서두를 것 없네. 천천히 하게나.`),
    owlHourly: block(owl, `부엉 박사: 여보게, 벌써 한 시간이나 일했네. (부엉부엉)
  1. 6m 넘게 떨어진 곳을 20초 바라보게.
  2. 눈을 꼭 감았다가 크게 뜨기를 5번 하게.
  3. 턱을 당기고 목 뒤를 길게 늘이게.
  자네 눈은 하나뿐, 아니 둘뿐이라네.`),
    catHourly: block(cat, `냥조교: 야, 한 시간째 거북이 자세다냥? 빨랑 일어나라냥!
  1. 깍지 끼고 팔 쭉~ 위로!
  2. 허리에 손 얹고 뒤로 살짝 젖히기!
  3. 어깨 으쓱으쓱 빙글빙글~
  아 맞다, 박사님이 그러는데 눈도 살짝 감고 해보래. 난 전했다냥~`),
  },
  en: {
    welcome: block(owl, `Dr. Owl: Oho, a new patient, I mean, a new friend! Welcome. (hoo-hoo)
  I am Dr. Owl, keeper of your eyes. TA Cat over there handles the stretching.
  To mark our meeting, gaze far away for 20 seconds, if you please.`),
    greeting: block(owl, `Dr. Owl: Ah, you have come again! Welcome, my young friend. (hoo-hoo)
  And how are those eyes of yours? I have prepared a little exercise.
  1. Blink slowly, ten times.
  2. Gaze at something far away for 20 seconds.
  Now then, do begin.`),
    close: block(sleepyOwl, `Dr. Owl: The work is in good hands, so let your eyes rest. (hoo)
  Close them gently for 20 seconds, if you please.`),
    minute: block(owl, `Dr. Owl: Hmm, this task shall take a while. Grant me one minute. (hoo-hoo)
  1. Close your eyes and rest for 20 seconds.
  2. Roll your eyes slowly, side to side, then up and down.
  3. Tuck your chin and roll your shoulders.
  There is no hurry. Take your time.`),
    owlHourly: block(owl, `Dr. Owl: My dear friend, a whole hour has passed. (hoo-hoo)
  1. Look at something 6 metres away for 20 seconds.
  2. Squeeze your eyes shut, then open them wide, five times.
  3. Tuck your chin and lengthen the back of your neck.
  You have but one pair of eyes, you know.`),
    catHourly: block(cat, `TA Cat: Yo, a whole hour in turtle mode? Up, up, up, meow!
  1. Lace your fingers and reach for the ceiling!
  2. Hands on hips, lean back a lil'!
  3. Shrug shrug, roll those shoulders~
  Oh yeah, the Doc says close your eyes while you're at it. Told ya, meow~`),
  },
};
