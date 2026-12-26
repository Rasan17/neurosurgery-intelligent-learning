<p align="center"><img src="assets/listserv-logo.jpg" width="110" alt="Neurosurgery Research Listserv logo"></p>

# Neurosurgery Intelligent Learning

**Cases that make you think before you see the answer.**

Free, interactive, case-based neurosurgery modules built from published, open-access case reports. At each stage the learner decides what they would do, then sees what the treating team did and why, with teaching points and a link to the original paper.

**Live site:** https://rasan17.github.io/neurosurgery-intelligent-learning/

| Module | Cases | Level |
|---|---|---|
| [Complex Hydrocephalus](hydrocephalus/) | 10 | Foundation to Advanced |
| [Cerebral Aneurysms](aneurysms/) | 10 | Foundation to Advanced |

> **Draft for expert review.** The cases were prepared with AI assistance from published case reports and are being checked by neurosurgeons. They are for education only and are not clinical guidance.

## Anonymous progress and results

- No sign-in. Each learner gets a random code (e.g. `NIL-ABCD-2345`) that keeps their place in every module.
- Learners can stop at any stage and continue later. On another device they enter their code, or open their personal resume link (`?code=…`), to reload their progress. "Email it to myself" opens the learner's own email app; no email address is sent to or stored by the site.
- If the learner allows it (on by default, switchable at any time), the site sends the following under the code only: module, case, each answer and whether it matched the treating team's choice, time per stage, start and finish times, and an optional role. No names, emails, cookies or advertising trackers.
- Results go to a Google Sheet owned by the organiser, through a Google Apps Script web app (`backend/tracking.gs`). The evaluation forms open with the learner code filled in, so ratings can be matched to anonymous case results.

## Moderated discussion

Under each question, after the learner has answered, a Discussion panel shows approved comments and lets learners post (optional nickname, no links, no account). New comments go to the Discussion tab of the organiser's Google Sheet and appear only after the organiser ticks "Approved"; the organiser's reply (typed in the same row) appears beneath the comment. Learner codes are stored only to limit spam and to tell a learner, on their next visit, that the moderator has replied to their comment; codes are never shown. Reopening a finished case shows a review (the learner's answers, teaching points and every question's discussion) without recording a new attempt; "Try this case again" starts a new attempt.

## Structure

```
index.html              landing page
hydrocephalus/          module page + data/cases.js
aneurysms/              module page + data/cases.js
assets/app.js           shared case player (resume, recording hooks)
assets/tracker.js       learner code, local progress, anonymous recording
assets/config.js        recording endpoint and evaluation-form links
backend/tracking.gs     Apps Script web app (recording, resume, summary)
```

To add a module: copy a module folder, replace `data/cases.js`, set `data-module` and `data-label` on `<body>`, add the module name to `NIL_MODULES` in `backend/tracking.gs` (then redeploy), and add a card to `index.html`.

## Credits

Organiser and curator: **Dr G Narenthiran** MB ChB FEBNS FRCS(SN), Moderator-in-Chief, Neurosurgery Research Listserv · [www.neurotips.org](https://www.neurotips.org) · g.narenthiran@gmail.com

Case facts © their original authors; each case cites and links its source. No text, figures or tables of the original reports are reproduced.
