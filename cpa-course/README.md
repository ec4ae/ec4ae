# Tick and Tie: CPA review course

A CPA exam course for the 2027 blueprints (FAR, AUD, REG, BAR, ISC, TCP). It is a static site with no build step: open `index.html`.

| Part | Where |
| --- | --- |
| Lessons, homework questions, flashcards | `content/{far,aud,reg,bar,isc,tcp}.js` |
| More questions, added to the same modules | `content/more.js` |
| Task-based simulations | `content/tbs.js`, `content/tbs2.js` |
| Literature index for research parts | `content/lit.js` |
| Deeper lesson parts, with their questions and cards | `content/deep/` |
| Blueprint topics that needed more, and extra practice per topic | `content/gaps/` |
| Checklist of every topic in the 2027 blueprints, and the words that pick its questions | `content/blueprint.js` |
| Simulations that draw new facts each time | `content/gen.js`, `content/gen2.js` |
| Lesson videos: scripts, sound, how to change them | `video/` (see `video/README.md`) |
| Number drills that generate new questions | `content/drills.js` |
| Exam format, 2027 changes, dates, tax table, formulas, sources | `content/info.js` |
| Screens | `js/app.js`, `js/quiz.js`, `js/video.js`, `js/tools.js`, `js/community.js` |
| Practice test room and timed exams | `js/room.js` |
| Progress and sync | `js/store.js` |

## Adding content

Content files are plain text inside one string:

```
#M far-16|2|Module title|45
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

`#+ far-6` adds questions to a module that already exists. Question ids come from the question text, so rewording a question resets saved progress on it. Check any change with:

```bash
node cpa-course/test/content.test.js
```

The full-length exam uses the real testlets of each section (for example 25, 25, 2, 3, 2 for FAR). The test fails if these counts change, if a section has too few questions, or if a topic on the checklist has fewer than five questions or no lesson text.

A simulation in `content/gen.js` is a function of a seed: `far-g1~52` is always the same version. `COURSE.sim(id)` builds it. Exhibits can hold a chart: `@chart title|Q1,Q2|Name:3,4;Name:5,6`.

## Where data lives

Opened as a file, progress stays in the browser. Published as a claude.ai artifact, progress syncs to a private record per person, and Community, the tutor and read-aloud turn on. Each person can change only their own community record, `feed/<id>`; the owner can remove posts.

## Keeping it current

`content/info.js` shows the date the facts were checked. Review it when the AICPA posts new blueprints, score dates or pass rates, and when the IRS posts new inflation amounts. Tax lessons and questions use 2026 amounts. Two items need work in 2027: PCAOB QC 1000 as amended is tested from July, and COBIT moves from 2019 to 7 (shared content only from July, COBIT 7 alone from January 2028).

Independent material, not affiliated with the AICPA, NASBA or any review provider. AI helped write it and no CPA has reviewed it yet.

## Launching the public version

The same files run as a public site with accounts once `js/config.js` is filled in. Until then the course works without accounts.

1. Create a Supabase project and run `supabase/schema.sql` in its SQL editor, once.
2. In Authentication, URL Configuration, set the Site URL to the public address of the course and add it as a redirect URL.
3. In Authentication, connect an email sender (custom SMTP). Supabase's built-in sender is only for testing and will not reach the public. Set the minimum password length to 8.
4. Put the project URL and the publishable key in `js/config.js`. Never use a secret key there.
5. In the GitHub repository settings, open Pages and deploy from the branch that holds this folder, at the root. The course appears at `https://<owner>.github.io/<repo>/cpa-course/`.
6. Create your own account on the site, then make it a moderator in the SQL editor: `update tt.profiles set role='mod' where name='your display name';`

`supabase/test.sql` checks who can read and change what. Run it only on a throwaway database: it needs `schema.sql` loaded, and it undoes its own changes.
The AI tutor is not part of the public version, because every question would cost the site owner money.
