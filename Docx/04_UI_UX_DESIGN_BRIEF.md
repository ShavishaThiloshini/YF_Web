# UI/UX Design Brief

## St. Andrew's Church -- Batticaloa Youth Fellowship Year-End Celebration Website

**Version:** 1.0 \| **Design status:** Approved direction

## 1. Objective

Create a casual, youthful, welcoming, playful, and memorable celebration
experience---not a corporate event-management site. The approved Home
page is accepted and must remain unchanged.

## 2. Brand

Use the supplied official St. Andrew's Church -- Batticaloa Youth
Fellowship logo unchanged. Preserve artwork, proportions, and original
colours. Show it prominently on the welcome page and consistently in
site identity.

### Palette

-   Deep royal blue `#142477`
-   White `#FFFFFF`
-   Icy blue `#EEF3FF`
-   Soft blue `#DCE6FF`
-   Supporting brighter royal blue and muted silver-blue, used
    sparingly.

## 3. Visual Language

Friendly rounded typography; rounded buttons/cards; subtle shadows;
stars, sparkles, doodles, and confetti; smooth, slightly bouncy
animations. Avoid corporate/luxury styling, excessive glassmorphism,
complex gradients, and visual clutter.

## 4. Home Page --- Approved

Do not modify. It contains the official logo, welcome title/message,
large days-hours-minutes-seconds countdown, navigation to the three
feature pages, responsive layout, and entrance animations. Countdown
date/time and final copy remain configurable inputs.

## 5. Shared UI

-   Navigation to Home, Memo Walls, Surprise Zone, and Q&A Quiz.
-   Optional floating music player with play/pause, volume, and
    previous/next when available; no autoplay.
-   Footer with fellowship branding, Happy New Year greeting,
    encouraging message, and festive details.

## 6. Memo Walls

### Appearance

Must look and behave like a physical pinboard/noticeboard/scrapbook, not
a regular photo gallery. Use a corkboard-inspired surface adapted to the
blue-white brand. Show individual paper notes/photos, slight rotations,
pushpins, tape, paper details, and small doodles. Keep content legible
and responsive.

### Form

A visible **+ Add Memo** button smoothly expands an attractive form
directly on the page, with close/cancel. Exactly three fields: 1. Name
--- compulsory. 2. Memo Note --- optional textarea. 3. Image ---
optional upload with preview.

Use **Pin to Wall** as the submit action. Accept name+note, name+image,
and name+note+image. Reject name only and missing name. On success pin
the memo, show supplied content/name, reset and close the form, and show
friendly feedback. Multiple submissions are allowed.

### Detail

Clicking a pinned memo opens an expanded detail view showing full note,
image if supplied, contributor name, and close button.

## 7. Surprise Zone

Show exactly nine gift boxes in a responsive grid. Each unopened gift
card contains only the gift-box image as its main content; no
descriptions, numbers, or messages inside the card. Add subtle hover
effects.

On selection: move gift to centre; dim background; focus on gift;
animate lid visibly opening; reveal the surprise. Reveal may be a
message, photo, short video, challenge, or approved content type.
Intended one-gift-per-participant rule: mark opened, prevent another,
keep reveal accessible, and show friendly explanation on another
attempt. Prototype enforcement is temporary client-side state only.

## 8. Q&A Quiz

Exactly ten individual open-ended questions. No leaderboard/team
competition. Show one question at a time with `03/10`-style numbering,
progress bar, question text, and text input or textarea. Use
Previous/Next and preserve typed answers. After question ten, provide
review and editing before submit. Completion screen displays all ten
submitted answers, a completion message, and Play Again. No MCQ
controls/options. Do not label arbitrary written answers
correct/incorrect.

## 9. Responsive Behaviour

Desktop, tablet, and mobile layouts must all work. Memo notes reflow
while retaining pinboard character. Gift grid adapts without changing
the count. Gift reveal remains centred. Quiz controls remain easy to
reach. Prevent horizontal overflow and keep touch targets comfortable.

## 10. Motion

Use purposeful transitions for form expansion, memo detail, gift
centring/lid opening/reveal, quiz progress, and button feedback. Do not
block interaction; respect reduced-motion preferences where practical.

## 11. Assets and Content Needed

Final celebration date/time/timezone; welcome/footer copy; music files;
nine gift visuals and surprise content; ten quiz questions; any approved
memo sample images.

## 12. Acceptance Checklist

-   Logo unchanged; Home untouched.
-   Memo page clearly resembles a physical pinboard.
-   Form has exactly three fields and correct validation.
-   Memo detail shows all submitted content.
-   Exactly nine gift boxes; no card descriptions/numbers.
-   Gift centring, dimming, visible lid animation, and reveal work.
-   Exactly ten written-answer questions; no MCQ.
-   Answers persist and can be reviewed.
-   Music does not autoplay; footer/navigation consistent; responsive
    pages.
