# 🦉 Dr. Owl's Clinic

> Your health matters, dear developer! - Dr. Owl

A [Claude Code](https://claude.com/claude-code) hook plugin where Dr. Owl and his TA Cat look after your eyes, neck and back.

[💖 한국어 README는 여기를 클릭해 주세요 !](README.ko.md)

## When they show up

| When | What you get |
|---|---|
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

## Language

Korean on Korean system locales, English otherwise. Override with `DR_OWL_LANG=ko` or `en`.

## Disclaimer

General break reminders, not medical advice. See a doctor for pain or vision problems.

## License

MIT
