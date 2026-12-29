# Tick and Tie: CPA review course

A CPA exam course for the 2027 blueprints (FAR, AUD, REG, BAR, ISC, TCP). It is a static site with no build step: open `index.html`.

| Part | Where |
| --- | --- |
| Lessons, homework questions, flashcards | `content/{far,aud,reg,bar,isc,tcp}.js` |
| More questions, added to the same modules | `content/more.js` |
| Task-based simulations | `content/tbs.js`, `content/tbs2.js` |
| Literature index for research parts | `content/lit.js` |
| Deeper lesson parts, with their questions and cards | `content/deep/` |
| Lesson videos: scripts, sound, how to change them | `video/` (see `video/README.md`) |
| Number drills that generate new questions | `content/drills.js` |
| Exam format, 2027 changes, dates, tax table, formulas, sources | `content/info.js` |
| Screens | `js/app.js`, `js/quiz.js`, `js/video.js`, `js/tools.js`, `js/community.js` |
| Practice test room and timed exams | `js/room.js` |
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

`#+ far-6` adds questions to a module that already exists. Question ids come from the question text, so rewording a question resets saved progress on it. Check any change with:

```bash
node cpa-course/test/content.test.js
```

The full-length exam uses the real counts for each section (for example 50 questions and 7 simulations for FAR). The test fails if a section no longer has enough for one.

## Where data lives

Opened as a file, progress stays in the browser. Published as a claude.ai artifact, progress syncs to a private record per person, and Community, the tutor and read-aloud turn on. Each person can change only their own community record, `feed/<id>`; the owner can remove posts.

## Keeping it current

`content/info.js` shows the date the facts were checked. Review it when the AICPA posts new blueprints, score dates or pass rates, and when the IRS posts new inflation amounts. Tax lessons and questions use 2026 amounts.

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
