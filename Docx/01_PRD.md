# Product Requirements Document (PRD)

## St. Andrew's Church -- Batticaloa Youth Fellowship Year-End Celebration Website

**Version:** 1.0 \| **Scope:** Front-end entertainment website

## 1. Overview

A youthful, friendly website for the Youth Fellowship year-end
celebration. It brings members together through a welcome/countdown
page, shared memories, a surprise-gift experience, and an individual
written-answer quiz. It is not an event-management, RSVP, ticketing, or
attendance platform.

## 2. Goals

-   Welcome visitors with fellowship branding and a live countdown.
-   Let members contribute text and/or photo memories.
-   Provide nine surprise gifts, with one gift opening per participant
    as the intended rule.
-   Provide an individual quiz with exactly ten open-ended questions.
-   Offer optional music controls without autoplay.
-   Work across desktop, tablet, and mobile.

## 3. Users

Youth Fellowship members visiting the site, posting memories, opening a
gift, or completing the quiz. No account-registration flow is included
in the current prototype.

## 4. Scope

### Home

-   Official fellowship logo, welcome title/message, countdown (days,
    hours, minutes, seconds).
-   Navigation to Memo Walls, Surprise Zone, and Q&A Quiz.
-   The approved Home page design must remain unchanged.

### Shared music

-   Optional floating player across pages.
-   Play/pause, volume, previous/next when multiple tracks exist.
-   Never autoplay.

### Memo Walls

-   Physical pinboard/noticeboard/scrapbook appearance, not a standard
    gallery.
-   Visible **+ Add Memo** action expands an inline form.
-   Exactly three fields: Name (required), Memo Note (optional
    textarea), Image (optional upload with preview).
-   Valid: name + note; name + image; name + note + image.
-   Invalid: name only, or missing name.
-   Successful submissions become pinned memos; multiple submissions
    allowed.
-   Selecting a memo opens an expanded detail view with name, full
    note/image, and close action.

### Surprise Zone

-   Exactly nine gift boxes.
-   Unopened cards show only the gift-box image as their main
    content---no numbers, descriptions, or messages.
-   Selecting a gift centres it, dims the background, animates a visible
    opening lid, and reveals the surprise.
-   Reveal types may include message, photo, short video, or challenge.
-   Intended rule: one gift per participant; opened content remains
    accessible.

### Q&A Quiz

-   Exactly ten questions; individual quiz, no leaderboard or team
    competition.
-   One question at a time, question number, progress bar, question
    text, and typed answer input/textarea.
-   Previous/Next navigation preserves answers.
-   Review answers before final submission.
-   Completion screen displays all ten submitted answers and Play Again.
-   No MCQ options and no automatic correctness claims for arbitrary
    written answers.

### Footer

Fellowship branding, Happy New Year greeting, short encouraging message,
and festive details.

## 5. Out of Scope

Accounts/authentication, RSVP/event management, leaderboard/team
competition, automatic free-text grading, admin dashboard, payment
processing, backend/database hosting, and permanent media storage in the
current prototype.

## 6. Non-functional Requirements

Responsive layout; readable typography; consistent branding; accessible
labels and focus states; restrained animations; useful validation and
success/error feedback; no audio autoplay; reasonable media performance.

## 7. Brand Direction

-   Deep royal blue `#142477`
-   White `#FFFFFF`
-   Icy blue `#EEF3FF`
-   Soft blue `#DCE6FF` Supporting brighter royal blue and muted
    silver-blue may be used sparingly. Use rounded typography, buttons
    and cards, subtle shadows, stars/sparkles/doodles/confetti. Avoid
    corporate, luxury, or excessive glassmorphism styling.

## 8. Unconfirmed Inputs

Celebration date/time/timezone; final welcome/footer copy; music tracks;
final ten quiz questions; nine surprise contents/media; persistence
requirements; participant identity method; media storage approach. These
must be supplied/approved, not assumed.

## 9. Success Criteria

Home remains unchanged; all three feature pages match approved
interactions; memo validation works; exactly nine gifts appear; gift
reveal works; exactly ten written-answer questions appear; answers
persist during quiz navigation; music does not autoplay; responsive
navigation works.
