# SkillSwap — Project Brief

## Purpose

**SkillSwap** is a peer-to-peer skill exchange platform where people teach what they know and learn what they want—without needing to pay for traditional courses.

## Problem

Learning a new skill can be expensive or isolating. At the same time, most people already have useful skills (coding, design, languages, music, writing, tutoring) they could share with others.

## Solution

SkillSwap connects learners directly so they can list skills they can offer, list skills they want to learn, discover good matches, and arrange skill-swap sessions.

## Target Users

- Students looking to trade study help or technical skills
- Self-learners and hobbyists who want hands-on peer learning
- Professionals who want to pick up adjacent skills informally

## Main Features (Planned)

1. **User Profiles** — Create a profile with a short bio, skills offered, and skills wanted.
2. **Skill Listings & Discovery** — Browse and search available skills by topic or keyword.
3. **Swap Matching & Requests** — Send, accept, or decline skill-exchange requests with other users.
4. **Session Scheduling** — Agree on a time and format (online or in-person) for a swap session.
5. **Feedback & Ratings** — Leave brief feedback after completing a session to build trust.

## Tech Stack

- **Frontend (`client/`):** React + Vite
- **Backend (`server/`):** Node.js + Express
- **Database / ORM (planned):** Prisma with a relational database

## Current Status

Initial monorepo setup with:
- A working Express backend exposing `GET /api/health`
- A minimal React homepage displaying the title and live API connection status
