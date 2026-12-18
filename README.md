[🔗 한국어 README 바로가기 ->](README.ko.md)

# 🦉 Dr. Owl's Clinic

> Your health matters, dear developer! - Dr. Owl

Deep in a build, you forget to blink. Your neck creeps toward the monitor, and an hour is gone.
So a small clinic has opened inside your terminal.

- 🦉 **Dr. Owl**, the director. A solemn, kindly old owl who prescribes eye rest.
- 🐱 **TA Cat**, the assistant. Cheeky and restless, drags you out of your chair to stretch.

It is a [Claude Code](https://claude.com/claude-code) hook plugin: while Claude does the work, the two of them look after your eyes, neck and back.

## When they show up

| When | What you get |
|---|---|
| Right after installing (first new session or message) | A one-time welcome from Dr. Owl |
| First session of the day | Dr. Owl's greeting and a short eye exercise |
| You hand over a task that looks long | 20-second eye rest or a 1-minute routine (quiet for 10 minutes after any notice) |
| 60 minutes of work | Dr. Owl's eye exercise and TA Cat's stretch, taking turns |

- "Looks long" is a guess from your prompt: 200+ characters, or words such as `implement`, `refactor`, `test`, `build`, `analyze` (Korean equivalents too). It can be wrong.
- More than 15 quiet minutes counts as a break and restarts the work timer.
- Hooks run when you send a prompt, so there is no alarm on the dot.
- Messages are shown to you only. They are not added to Claude's context.

## Example

```text
   ,___,
   (O,O)
   /)_)
  --""--
Dr. Owl: Ah, you have come again! Welcome, my young friend. (hoo-hoo)
  And how are those eyes of yours? I have prepared a little exercise.
  1. Blink slowly, ten times.
  2. Gaze at something far away for 20 seconds.
  Now then, do begin.
```

```text
   /\_/\
  ( -.o )
   > ^ <
TA Cat: Yo, a whole hour in turtle mode? Up, up, up, meow!
  1. Lace your fingers and reach for the ceiling!
  2. Hands on hips, lean back a lil'!
  3. Shrug shrug, roll those shoulders~
  Oh yeah, the Doc says close your eyes while you're at it. Told ya, meow~
```

## Install

Requires [Node.js](https://nodejs.org). Run inside Claude Code:

```
/plugin marketplace add yoorym-kim/dr-owls-clinic
/plugin install dr-owls-clinic@dr-owls-clinic
```

Installed correctly? Start a new session or send a message, and Dr. Owl shows up to greet you:

```text
   ,___,
   (O,O)
   /)_)
  --""--
Dr. Owl: Oho, a new patient, I mean, a new friend! Welcome. (hoo-hoo)
  I am Dr. Owl, keeper of your eyes. TA Cat over there handles the stretching.
  To mark our meeting, gaze far away for 20 seconds, if you please.
```

## Language

Korean on Korean system locales, English otherwise. Override with `DR_OWL_LANG=ko` or `en`.

## Disclaimer

General break reminders, not medical advice. See a doctor for pain or vision problems.

## License

[MIT](LICENSE)

☕ If the clinic helped, and we meet some day, buy me a coffee. Entirely optional.
