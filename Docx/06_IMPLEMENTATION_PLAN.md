# Implementation Plan

## St. Andrew's Church -- Batticaloa Youth Fellowship Year-End Celebration Website

**Version:** 1.0 \| **Delivery:** Front-end prototype

## 1. Objective

Implement the approved designs in the existing React project. Preserve
the approved Home page and complete Memo Walls, Surprise Zone, and the
written-answer Quiz. Backend, database, secure identity, and permanent
media storage are future scope unless separately approved.

## 2. Principles

-   Inspect and reuse the existing codebase.
-   Do not rebuild without a technical reason.
-   Keep the approved Home page unchanged.
-   Reuse existing routes, shared components, and assets.
-   Implement and verify one feature at a time.
-   Use sample content until final content is provided.
-   Do not add unapproved event-management features.

## 3. Phases

### Phase 1 --- Repository Review

**Tasks:** Inspect package configuration, routes, components, styles,
assets, music player, footer, and build commands. Record the Home page
baseline.\
**Deliverables:** Repository map, successful baseline build, list of
reusable components.\
**Dependency:** Existing React project and approved UI.

### Phase 2 --- Shared Layout

**Tasks:** Verify Home/Memo/Surprise/Quiz routes; check navigation,
footer, responsive header, floating music player, and no-autoplay
behaviour. Avoid Home layout changes.\
**Deliverables:** Consistent shared layout and working
navigation/music.\
**Dependency:** Phase 1.

### Phase 3 --- Memo Walls

**Tasks:** Build pinboard surface and sample pinned notes; implement
expanding Add Memo form with exactly Name, Memo Note, Image; add
preview; validate name and note-or-image rule; pin valid submissions;
reset/close on success; implement memo detail view; test multiple
submissions and responsive layout.\
**Deliverables:** Interactive pinboard, validated form, detail view.\
**Dependencies:** Phase 2 and required assets.

### Phase 4 --- Surprise Zone

**Tasks:** Configure exactly nine gifts; build responsive image-only
unopened cards; implement gift centring, background dimming, visible lid
animation, and reveal types (message/photo/video/challenge); track
opened gift; prevent another opening in prototype state; keep opened
content accessible; test mobile/desktop.\
**Deliverables:** Nine-gift grid and complete opening/reveal
interaction.\
**Dependencies:** Phase 2 and gift assets/content.

### Phase 5 --- Q&A Quiz

**Tasks:** Add exactly ten questions; build one-question screen with
number/progress; implement text/textarea answers, Previous/Next, answer
preservation, review, submission, completion summary, and Play Again
reset. Confirm no MCQ or leaderboard.\
**Deliverables:** Ten-question written quiz with review and completion.\
**Dependencies:** Phase 2 and question content.

### Phase 6 --- Final Content

**Tasks:** Add final welcome/footer copy, countdown date/time/timezone,
music tracks, nine surprise contents/media, and ten quiz questions.\
**Deliverables:** Content-configured prototype.\
**Dependencies:** Final approved content and assets.

### Phase 7 --- Quality Review

**Tasks:** Test desktop/tablet/mobile; direct route loading; memo
validation cases; image preview/errors; gift count/opening/one-gift
simulation; quiz navigation/review/submit/restart; focus, labels,
contrast, reduced motion; no autoplay; verify Home unchanged.\
**Deliverables:** Responsive, interaction-tested prototype.\
**Dependencies:** Phases 2--6.

### Phase 8 --- Build and Handover

**Tasks:** Run production build; fix build issues; verify hosting route
fallback; write README setup/run instructions; document prototype
limitations and future backend requirements.\
**Deliverables:** Production build and handover notes.\
**Dependencies:** Phase 7 and hosting choice.

## 4. Priority Order

1.  Protect approved Home page and inspect repository.
2.  Verify shared routing, footer, and music.
3.  Implement Memo Walls.
4.  Implement Surprise Zone.
5.  Implement Quiz.
6.  Integrate final content.
7.  Run responsive and interaction testing.
8.  Build and prepare README/handover.

## 5. Acceptance Checklist

### Overall

-   [ ] Existing React project reused.
-   [ ] Home page unchanged.
-   [ ] All routes work directly and through navigation.
-   [ ] Footer/navigation consistent.
-   [ ] Music is optional and never autoplays.
-   [ ] Responsive layouts work.

### Memo Walls

-   [ ] Physical pinboard appearance.
-   [ ] Add Memo expands and can be cancelled.
-   [ ] Exactly three form fields.
-   [ ] Name required.
-   [ ] Name+note accepted.
-   [ ] Name+image accepted.
-   [ ] Name+note+image accepted.
-   [ ] Name only rejected.
-   [ ] Valid memos are pinned and details can be opened.

### Surprise

-   [ ] Exactly nine gift boxes.
-   [ ] Unopened cards show gift artwork only.
-   [ ] Gift centres and background dims.
-   [ ] Lid visibly opens and reveal appears.
-   [ ] One-gift rule simulated; limitation documented.
-   [ ] Opened content remains accessible.

### Quiz

-   [ ] Exactly ten questions.
-   [ ] One question at a time.
-   [ ] Written answers only; no MCQ.
-   [ ] Previous/Next preserve answers.
-   [ ] Review and completion summary work.
-   [ ] Play Again resets the quiz.

## 6. Risks and Mitigation

  -----------------------------------------------------------------------
  Risk                    Impact                  Mitigation
  ----------------------- ----------------------- -----------------------
  Final content delayed   Sample content remains  Keep content in
                                                  editable data files

  Large media files       Slow loading            Compress/resize assets

  Refresh loses client    User content may        Document prototype
  state                   disappear               limitation; decide
                                                  persistence

  Gift rule bypassed      More than one gift can  Add identity and
                          be opened               server-side enforcement
                                                  later

  Public unsafe uploads   Abuse or unsafe files   Add moderation and
                                                  server validation
                                                  before public
                                                  production

  Countdown date unknown  Cannot configure        Obtain date, time, and
                          countdown               timezone
  -----------------------------------------------------------------------

## 7. Future Scope

Backend API, persistent database, participant identity, reliable
one-gift enforcement, shared memo storage, upload moderation, admin
content management, quiz evaluation/manual review, and privacy-reviewed
analytics.

## 8. Release Readiness

Prototype is ready for review when acceptance checks pass, production
build succeeds, Home remains unchanged, and known limitations are
documented.
