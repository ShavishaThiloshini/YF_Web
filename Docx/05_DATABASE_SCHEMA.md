# Database Schema Document

## St. Andrew's Church -- Batticaloa Youth Fellowship Year-End Celebration Website

**Version:** 1.0 \| **Status:** Logical proposal only

## 1. Purpose and Scope

This document describes the logical data model that may be used if
persistent storage is added. The approved current build is a front-end
prototype using client-side state. No database technology has been
selected. This document does not imply a database has been created.

## 2. Data Areas

-   Memo submissions and optional image references.
-   Nine gift definitions and reveal content.
-   Participant gift-opening record.
-   Ten quiz questions.
-   Quiz submissions and written answers.
-   Site configuration and music tracks.

## 3. Relationship Overview

``` text
Participant ──< Memo
Participant ──< GiftOpening >── Gift
Participant ──< QuizSubmission ──< QuizAnswer >── QuizQuestion
SiteConfig
MusicTrack
```

Participant identity is not currently implemented. A production identity
method must be approved before enforcing participant-based limits.

## 4. Proposed Tables

### Participant (future, optional)

  Field            Type          Constraints
  ---------------- ------------- ------------------
  participant_id   UUID/string   Primary key
  display_name     VARCHAR       Policy-dependent
  created_at       DATETIME      Required

No password/account fields are proposed.

### Memo

  Field              Type          Constraints
  ------------------ ------------- ----------------------
  memo_id            UUID/string   Primary key
  participant_id     UUID/string   Nullable foreign key
  contributor_name   VARCHAR       Required
  note_text          TEXT          Nullable
  image_url          TEXT          Nullable
  created_at         DATETIME      Required

Rule: contributor_name cannot be blank, and at least one of note_text or
image_url must be supplied. Enforce in server validation and, where
supported, a database check constraint.

### Gift

  Field           Type          Constraints
  --------------- ------------- --------------
  gift_id         UUID/string   Primary key
  display_order   INTEGER       Unique, 1--9
  reveal_type     VARCHAR       Required
  reveal_text     TEXT          Nullable
  media_url       TEXT          Nullable
  is_active       BOOLEAN       Required

The configured active gift set must contain exactly nine records.

### GiftOpening

  Field            Type          Constraints
  ---------------- ------------- ----------------------
  opening_id       UUID/string   Primary key
  participant_id   UUID/string   Required foreign key
  gift_id          UUID/string   Required foreign key
  opened_at        DATETIME      Required

Rule: at most one opening per participant. A production database should
enforce a unique constraint on participant_id and use server-side
transactional validation. Client-side state is not secure enforcement.

### QuizQuestion

  Field            Type                     Constraints
  ---------------- ------------------------ ---------------
  question_id      UUID/string or INTEGER   Primary key
  question_order   INTEGER                  Unique, 1--10
  question_text    TEXT                     Required
  is_active        BOOLEAN                  Required

The active quiz configuration must contain exactly ten questions.

### QuizSubmission

  Field            Type          Constraints
  ---------------- ------------- ----------------------
  submission_id    UUID/string   Primary key
  participant_id   UUID/string   Nullable foreign key
  submitted_at     DATETIME      Required
  status           VARCHAR       draft/submitted

### QuizAnswer

  Field           Type                     Constraints
  --------------- ------------------------ -------------------------------------------
  answer_id       UUID/string              Primary key
  submission_id   UUID/string              Required foreign key
  question_id     UUID/string or INTEGER   Required foreign key
  answer_text     TEXT                     Nullable until answer policy is confirmed

Unique constraint: `(submission_id, question_id)`.

### SiteConfig

  Field          Type      Constraints
  -------------- --------- -------------
  config_key     VARCHAR   Primary key
  config_value   TEXT      Required

Possible values: countdown date/time/timezone, welcome copy, footer
copy, branding references.

### MusicTrack

  Field           Type          Constraints
  --------------- ------------- -------------
  track_id        UUID/string   Primary key
  title           VARCHAR       Required
  audio_url       TEXT          Required
  display_order   INTEGER       Required
  is_active       BOOLEAN       Required

## 5. Relationships and Business Rules

-   One participant may submit many memos.
-   A memo may have an optional participant reference.
-   One participant may have at most one GiftOpening.
-   Whether a gift itself can be opened only once globally is not
    specified; do not assume this additional restriction.
-   One quiz submission may contain up to ten answers.
-   Each submission has at most one answer per question.
-   Active gift count is exactly nine; active question count is exactly
    ten.

## 6. Indexes

Recommended: Memo.created_at; unique GiftOpening.participant_id;
QuizQuestion.question_order; QuizAnswer.submission_id;
QuizSubmission.submitted_at; unique ordering for active gifts/questions.

## 7. Media Storage

Store image/video files in an approved file/object storage service and
keep references in image_url/media_url. Provider, formats, size limits,
and retention policy remain undecided.

## 8. Privacy Decisions

Before production, decide public display of names, image moderation,
retention/deletion rules, quiz-answer access, and whether a privacy
notice/consent is required.

## 9. Prototype Mapping

Until a database is selected, memos and quiz answers may live in React
state; gifts/questions may be static data; opened status may be
client-side state. These are temporary prototype mechanisms, not durable
or secure storage.

## 10. Decisions Required

1.  Select database and backend architecture.
2.  Approve participant identity method.
3.  Confirm memo persistence requirements.
4.  Select media storage and file restrictions.
5.  Decide quiz-answer retention/access.
6.  Confirm whether gifts are reusable by different participants or
    globally single-use.
