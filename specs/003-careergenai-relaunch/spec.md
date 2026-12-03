# Feature Specification: CareerGENAI case study refresh (Dec 2026)

**Feature Branch**: `003-careergenai-relaunch`
**Created**: 2026-12-03
**Status**: Implemented
**Input**: "Update the CareerGENAI part of my portfolio" after the production relaunch of CareerGENAI.

> Compact spec: content-only change to one project entry. No layout or component changes.

## Problem
The CareerGENAI case study describes the 2025 prototype ("Working prototype", Gemini 2.5 Flash,
Recharts, "add retention before any public deployment"). The app is now live with evidence
verification, job-posting matching, bullet rewrites, privacy safeguards and CI.

## User Scenarios & Testing
### User Story 1 - A recruiter sees the current project and can try it (Priority: P1)
**Acceptance**: Given /work/careergenai and the Work card, When opened, Then the status reads
"Live", the copy describes the relaunched app, and a "Live demo" link opens
https://careergenai-swart.vercel.app alongside "View code".

## Requirements
- **FR-001**: Every claim MUST come from the relaunch work Kutay approved on 2026-12-03 (constitution I).
- **FR-002**: Copy uses no contractions (constitution V).
- **FR-003**: The résumé page and PDF are NOT changed here (constitution II); the PDF stays the
  source of truth for résumé facts and is updated separately if Kutay wants.

## Success Criteria
- **SC-001**: `npm run check` passes.
- **SC-002**: The case study page renders with both links.
