# Lesson videos

Each module has one video of about four to five minutes. The page draws the scenes itself and plays a narration file, so a video is text plus about a megabyte of sound, and it stays sharp at any size. The voice is a computer voice.

- `far.js` to `tcp.js`: the scripts. This is where you edit.
- `deep/far.js` to `deep/tcp.js`: the longer second half of each video. It plays just before the recap.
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

`@` starts a scene. Scene types are `list`, `steps`, `flow`, `vs`, `table`, `math`, `je`, `trap`, `quiz`, `part` (opens the second half) and `recap`. `-` is an item, `=` a total, `+` a quiz answer, `>` a spoken line and `~` a five-second pause. Icons are the names in `VI` in `js/video.js`.

## Making the sound again

You need Python with `kokoro-onnx` and `soundfile`, plus `ffmpeg`, the Kokoro-82M model file and its voices file (Apache 2.0 license).

```
node video/build/speech.js > segments.json
python video/build/narrate.py segments.json kokoro.onnx voices.bin out 0/1
node video/build/times.js out
node test/content.test.js
```

Only videos whose words changed are recorded again, and lines already recorded are reused from `out/lines`. The content test fails if a script and its sound do not match.
