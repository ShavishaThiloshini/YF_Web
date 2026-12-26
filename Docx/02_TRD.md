# Technical Requirements Document (TRD)

## St. Andrew's Church -- Batticaloa Youth Fellowship Year-End Celebration Website

**Version:** 1.0 \| **Delivery:** Client-side prototype

## 1. Technical Overview

Build on the existing React project. Use React, Tailwind CSS, React
Router DOM, and Lucide React. Reuse the current repository structure and
components; do not rebuild the application unnecessarily. The current
scope is front-end only.

## 2. Technology

  Layer         Technology          Purpose
  ------------- ------------------- ----------------------------
  UI            React               Component-based interface
  Styling       Tailwind CSS        Responsive styling
  Routing       React Router DOM    Page navigation
  Icons         Lucide React        Interface icons
  State         React hooks/state   Prototype interactions
  Persistence   Not selected        Requires a future decision

Do not introduce a backend, database, authentication provider, or
storage service without approval.

## 3. Routes

-   `/` --- Home
-   `/memo-walls` --- Memo Walls
-   `/surprise` --- Surprise Zone
-   `/quiz` --- Q&A Quiz

Keep shared navigation, optional music player, and footer consistent
across routes. The approved Home page must remain visually unchanged.

## 4. Suggested Component Organisation

``` text
src/
  assets/
  components/
    Header/
    Footer/
    MusicPlayer/
    Countdown/
    MemoCard/
    MemoForm/
    GiftBox/
    QuizProgress/
  pages/
    Home/
    MemoWalls/
    SurpriseZone/
    Quiz/
  data/
    sampleMemos.js
    surpriseGifts.js
    quizQuestions.js
  utils/
  App.jsx
  main.jsx
```

Adapt to the existing project structure rather than forcing this exact
layout.

## 5. Feature Requirements

### Home/countdown

Use a configurable celebration date/time/timezone. Update the countdown
every second and handle the expired state. Do not alter the approved
Home layout.

### Music

Audio starts only after Play is selected. Provide pause and volume;
previous/next only when multiple tracks are configured. Handle missing
audio gracefully.

### Memo Walls

Memo model: id, contributor name, optional note, optional image
reference, creation timestamp. Trim name/note. Reject empty name.
Require note or image. Accept name+note, name+image, and
name+note+image. On success add memo, reset/close form, and show
feedback. Provide image preview and expanded detail view. Release object
URLs when no longer required. Set approved image type/size limits before
production.

### Surprise

Define exactly nine gift records with stable IDs and reveal types.
Unopened cards show only gift artwork as main content. Selection
triggers centring, background dimming, visible lid-opening animation,
then reveal content. Support message, image, video, and challenge. Keep
opened content accessible.

The one-gift restriction can only be simulated in client-side state. It
is not secure across reloads, browsers, or devices. Production
enforcement requires an approved participant identity method and
server-side validation.

### Quiz

Store exactly ten question records. Render one at a time with progress
and text/textarea answer. Store answers by stable question ID.
Previous/Next must preserve answers. Provide review, final submission,
completion summary, and Play Again reset. Do not implement automatic
grading unless accepted-answer rules are separately approved.

## 6. State and Persistence

Current prototype state is client-side and may be lost on refresh.
Persistence technology is not selected. Local storage may support a
single-device demo but is not secure for enforcing the gift rule. Shared
cross-device data requires a backend and persistent storage.

## 7. Responsive and Accessibility

Mobile-first layout. Memo board reflows on small screens; gift grid
retains nine items; reveal stays centred; quiz controls remain usable.
Use semantic controls, labels, visible focus, meaningful image
alternatives, sufficient contrast, and reduced-motion support where
practical.

## 8. Reliability and Privacy

Handle missing media and invalid files gracefully. Prevent duplicate
rapid submissions. Clean up timers/listeners/object URLs. A public
production site accepting uploads needs server-side validation, file
restrictions, moderation/abuse controls, and a privacy notice.

## 9. Deployment

Hosting provider/domain are undecided. Configure client-side route
fallback so direct refreshes on all routes work.

## 10. Technical Acceptance

Build succeeds; all routes work; Home unchanged; memo validation/detail
works; exactly nine gifts and opening reveal work; exactly ten
written-answer questions work; answers persist during navigation; no
autoplay; responsive layouts pass.
