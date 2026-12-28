# Tick and Tie: CPA review course

A CPA exam course for the 2027 blueprints (FAR, AUD, REG, BAR, ISC, TCP). It is a static site with no build step: open `index.html`.

| Part | Where |
| --- | --- |
| Lessons, homework questions, flashcards | `content/{far,aud,reg,bar,isc,tcp}.js` |
| Task-based simulations | `content/tbs.js` |
| Number drills that generate new questions | `content/drills.js` |
| Exam format, 2027 changes, dates, tax table, formulas, sources | `content/info.js` |
| Screens | `js/app.js`, `js/quiz.js`, `js/tools.js`, `js/community.js` |
| Progress and sync | `js/store.js` |

## Adding content

Content files are plain text inside one string:

```
#M far-15|2|Module title|45
## Heading
* bullet
! exam trap
~ memory aid
$ worked example // next line
? Question
+ right answer
- wrong answer (three of these)
= why
% card front :: card back
```

Question ids come from the question text, so rewording a question resets saved progress on it. Check any change with:

```bash
node cpa-course/test/content.test.js
```

## Where data lives

Opened as a file, progress stays in the browser. Published as a claude.ai artifact, progress syncs to a private record per person, and Community, the tutor and read-aloud turn on. Each person can change only their own community record, `feed/<id>`; the owner can remove posts.

## Keeping it current

`content/info.js` shows the date the facts were checked. Review it when the AICPA posts new blueprints, score dates or pass rates, and when the IRS posts new inflation amounts. Tax lessons and questions use 2026 amounts.

Independent material, not affiliated with the AICPA, NASBA or any review provider. AI helped write it and no CPA has reviewed it yet.
