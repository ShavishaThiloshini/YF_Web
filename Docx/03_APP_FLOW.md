# Application Flow Document (AFD)

## St. Andrew's Church -- Batticaloa Youth Fellowship Year-End Celebration Website

**Version:** 1.0

## 1. Purpose

Describe the visitor journey and interactions across the entertainment
website.

## 2. Main Navigation

``` text
Home / Welcome
  ├── Memo Walls
  ├── Surprise Zone
  └── Q&A Quiz

Shared: Navigation | Optional Music Player | Footer
```

## 3. Home Flow

1.  Visitor opens the website.
2.  Home shows official logo, welcome message, countdown, and
    navigation.
3.  Countdown updates continuously.
4.  Visitor selects Memo Walls, Surprise Zone, or Q&A Quiz.
5.  Visitor may start music manually. The approved Home design is not to
    be changed.

## 4. Music Flow

1.  Player appears as an optional floating control.
2.  Audio is stopped by default.
3.  Visitor selects Play.
4.  Visitor may pause, adjust volume, or change tracks if multiple
    tracks exist.
5.  Route navigation should not unexpectedly restart playback.

## 5. Memo Walls Flow

### View

1.  Visitor opens Memo Walls.
2.  A physical pinboard-style surface displays sample or submitted
    memos.
3.  Memos appear as individual paper/photo pieces with pins, tape, and
    slight rotations.
4.  Visitor selects a memo to inspect it.

### Add

1.  Visitor selects **+ Add Memo**.
2.  An inline form expands smoothly.
3.  Visitor enters required Name.
4.  Visitor may enter Memo Note and/or upload an Image.
5.  Image preview appears when selected.
6.  Visitor selects **Pin to Wall**.
7.  Validate: name required; at least one of note or image required.
8.  Invalid input displays a helpful message and keeps the form
    available.
9.  Valid input creates a pinned memo, resets/closes the form, and shows
    success feedback.

### Detail

1.  Visitor selects a pinned memo.
2.  Expanded detail view shows contributor name, full note, and image if
    provided.
3.  Visitor closes the detail view to return to the board.

## 6. Surprise Zone Flow

1.  Visitor opens Surprise Zone.
2.  Exactly nine gift boxes appear; unopened cards show only gift
    artwork.
3.  Visitor selects a gift.
4.  Gift moves to screen centre and background dims.
5.  Lid visibly opens through animation.
6.  Surprise content appears (message/photo/video/challenge).
7.  Gift is marked opened; content remains accessible.
8.  If participant attempts another gift, show a friendly one-gift
    explanation and prevent it in the prototype state.

The one-gift rule is only a client-side simulation until identity and
server-side enforcement are implemented.

## 7. Quiz Flow

1.  Visitor opens Q&A Quiz.
2.  First of ten questions appears.
3.  Show question number (e.g. 03/10), progress bar, question, and
    written-answer input.
4.  Visitor types an answer and selects Next.
5.  Previous returns to earlier questions without clearing answers.
6.  After question ten, show review of all answers.
7.  Visitor may go back and edit.
8.  Visitor submits.
9.  Completion screen shows all ten submitted answers and a completion
    message.
10. Play Again resets quiz state.

No MCQ options, leaderboard, team competition, or automatic correctness
judgement are included.

## 8. Error and Empty States

-   Empty memo board: invite visitor to add a memory.
-   Invalid memo: explain missing name or note/image requirement.
-   Invalid image: show upload error.
-   Already-opened gift: explain one-gift rule.
-   Missing reveal media: show graceful fallback.
-   Expired countdown: show celebration/expired state.
-   Blank quiz answers: follow the answer-required policy approved
    before release.

## 9. Completion

A visitor can navigate the site, add and inspect valid memos, open one
gift in the prototype, complete/review the ten written questions, and
control music manually.
