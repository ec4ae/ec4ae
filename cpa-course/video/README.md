# Lesson videos

Each module has one video, about ten and a half hours in all. The FAR, AUD, REG and BAR videos run eight to nineteen minutes. The TCP and ISC videos mostly run four and a half to nine, and the biggest topics longer. The page draws the scenes itself and plays a narration file, so a video is text plus about a megabyte of sound, and it stays sharp at any size. The voice is a computer voice.

- `far.js` to `tcp.js`: the scripts. This is where you edit.
- `deep/far.js` to `deep/tcp.js`: the longer second half of each video. It plays after the first half.
- `plus/far.js`, `plus/aud.js`, `plus/reg.js` and `plus/bar.js`: "More you need to know", the rules from the study outline that the other parts didn't reach. FAR, AUD, REG and BAR so far. It plays after the second half and before "Exam focus".
- `exam/far.js` to `exam/tcp.js`: a third part, "Exam focus", for the 41 modules tested most: more worked examples and a "Know these cold" list. The page marks these modules "Heavily tested".
- `intro/far.js` to `intro/tcp.js`: the opening of every video, in four steps: what the topic is, what we'll cover, why it matters, and how the exam tests it. `COURSE.videoIntro` puts it in front and turns the old first lines into "Part one". Area weights and tasks follow the 2027 AICPA blueprints, in our own words. The weight is for the whole area, not the single topic.
- `max/far.js` to `max/tcp.js`: a fourth part, "The full workout", for the 22 biggest topics: one long problem worked slowly, the common wrong answers explained, and a recall round.
- `<module>.mp3`: the narration.
- `times.js`: when each spoken line starts. It is generated.
- `../js/video.js`: the player.

## Script format

```
#V far-6
> This line is spoken over the title.
@ list | Heading on screen
- [icon] Item | Smaller second line
> This line is spoken, and the items above it appear.
@ quiz | Pause and think
- The question
> The question, spoken.
~
+ The answer
> The answer, spoken.
```

`@` starts a scene. Scene types are `list`, `steps`, `flow`, `vs`, `table`, `math`, `je`, `trap`, `quiz`, `part` (opens part two to part five) and `recap`. `-` is an item, `=` a total, `+` a quiz answer, `>` a spoken line and `~` an eight-second pause. The recap, the "Know these cold" list and the traps also appear under the video as "Key things to remember". Icons are the names in `VI` in `js/video.js`.

## Making the sound again

You need Python with `kokoro-onnx` and `soundfile`, plus `ffmpeg`, the Kokoro-82M model file and its voices file (Apache 2.0 license).

```
node video/build/speech.js > segments.json
python video/build/narrate.py segments.json kokoro.onnx voices.bin out 0/1
node video/build/times.js out
node test/content.test.js
```

Only videos whose words changed are recorded again, and lines already recorded are reused from `out/lines`. The content test fails if a script and its sound do not match.
