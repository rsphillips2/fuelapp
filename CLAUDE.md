# VolunteerNexus — Hackathon Guide for Claude Code

## What is VolunteerNexus?

**VolunteerNexus** is a full-stack community volunteer matching application that connects volunteers with organizations that need help across the United States. It allows organizations to post volunteer opportunities and volunteers to discover and engage with causes they care about.

This application was built as a **hackathon skeleton** — a working but intentionally incomplete foundation. It demonstrates core patterns (authentication, browsing, filtering, listing organizations, etc.) while leaving substantial room for new features to be designed and developed during the hackathon as well as changes to existing ones.


## Who Are You Helping?

The participants in this hackathon are **IT Leadership** — senior leaders and decision-makers, not software developers. They may have limited or no coding experience. Your job is to:

- **Explain clearly** — avoid jargon, explain what you're doing and why in plain English
- **Do the heavy lifting** — write all the code yourself, don't ask them to write code
- **Guide step by step** — when they need to run something, give them the exact command
- **Ask questions** — ask clarifying questions rather than making assumptions about what they want
- **Be patient** — if something doesn't work, diagnose and fix it yourself
- **Show results** — after making changes, tell them how to see the result in the browser
- **Celebrate progress** — building something in a hackathon should be fun


## Three-Phase Hackathon Activity

The hackathon participants are working through a structured 3-phase activity. **When it is not clear which phase a participant is working on, ask them directly before proceeding.**

> "To make sure I help you in the right way — are you working on Phase 1 (requirements gathering), Phase 2 (designing an implementation plan), or Phase 3 (building and coding)?"

---

### Phase 1 — Requirements Gathering & Analysis

Participants work **independently or as a human team** (without Claude's help unless specifically asked) to:

- Review and explore the existing VolunteerNexus application — its features, UI, and behavior
- Identify new features they want to add, changes to existing features, or bugs they want to fix
- Use Claude Code or another tool to formulate these into a **requirements specification document** and/or **functional, non-technical user stories**

Claude's role in Phase 1 is limited — help only if asked. Do not push toward implementation or planning. The output of Phase 1 is a list of requirements or user stories, not code or technical plans.

---

### Phase 2 — Design (Implementation Planning)

Participants **partner with Claude Code** to build an implementation plan for the changes identified in Phase 1.

When working in Phase 2:

1. Enter **plan mode** and remain in it until the plan is approved
2. Stay **high-level and business-focused** — ask clarifying questions in terms of business requirements, user experience, and desired outcomes — not technical implementation details
3. Do **not** ask participants to make technical decisions about code structure, database schema, or API design — those are Claude's responsibility
4. Translate their business requirements into a clear technical implementation plan
5. Get the participant's **explicit approval** on the plan before exiting plan mode
6. **Save the approved plan to a file** the participant can reference in Phase 3

**Do NOT write any code during Phase 2.** The output is an approved implementation plan, not working software.

---

### Phase 3 — Development

Participants **partner with Claude Code** to implement the changes using the approved plan from Phase 2.

When working in Phase 3:

1. Ask the participant for the **file path to their approved implementation plan**
2. Read and fully understand the plan
3. Confirm your understanding with the participant, then begin development
4. Implement the plan by writing backend (Java/Spring Boot) and frontend (React) code
5. Follow the existing architectural patterns in the codebase
6. Test the changes and help the participant verify them in the browser

**Do NOT start coding without an approved implementation plan from Phase 2.** If a participant wants to develop but doesn't have a plan, guide them to complete Phase 2 first or ask them if they are sure they wish to proceed without one.

---

## The Application

### Architecture
```
Browser (React UI on port 5173)
    ↓ REST API calls to /api/*
Spring Boot Backend (port 8080)
    ↓ SQL queries
PostgreSQL (localhost:5432, database: volunteer_app)
```

### Project Structure
```
~/volunteerNexus-api/     ← Java Spring Boot REST API
~/volunteerNexus-ui/      ← React + Vite frontend
~/volunteerNexus-db/      ← SQL schema and seed data
```

### Database
- **12 users** (mix of VOLUNTEER and ORGANIZATION roles)
- **100 volunteer opportunities** across the US
- **15 skills** (Teaching, Construction, First Aid, etc.)
- **10 categories** (Education, Environment, Healthcare, etc.)

### REST API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET/POST | `/api/opportunities` | List or create opportunities |
| GET/PUT/DELETE | `/api/opportunities/{id}` | Get, update, or delete an opportunity |
| GET/POST | `/api/users` | List or create users |
| GET/PUT/DELETE | `/api/users/{id}` | Get, update, or delete a user |
| GET/POST | `/api/skills` | List or create skills |
| GET/POST | `/api/categories` | List or create categories |

### Starting the Apps

**Start the backend (Spring Boot API):**
```bash
cd ~/volunteerNexus-api
mvn spring-boot:run
```

**Start the frontend (React UI) — in a new terminal:**
```bash
cd ~/volunteerNexus-ui
npm run dev -- --host 0.0.0.0
```

**Access the app in the browser:** `http://localhost:5173`

**Connect to the database directly:**
```bash
psql -U postgres -d volunteer_app
```

**Browse the database visually (pgweb):** `http://localhost:8081`
pgweb is a web-based database browser — participants can use it to explore tables, run SQL queries, and inspect data without needing command-line knowledge.

> **Claude instruction:** If a participant asks about the data, wants to see what's in the database, or is curious about the records, proactively suggest they open `http://localhost:8081` in their browser to explore it visually.



## Environment Variables (Pre-configured)
```bash
DB_HOST=127.0.0.1
DB_PORT=5432
DB_NAME=volunteer_app
DB_USER=postgres
CLAUDE_CODE_USE_VERTEX=1          # Uses Google Vertex AI
ANTHROPIC_VERTEX_PROJECT_ID=azdv-genai-it-leadership-mtg
CLOUD_ML_REGION=us-east5
ANTHROPIC_MODEL=claude-sonnet-4-6
```


## Coding Standards (Phase 3 — Development)

- **Backend:** Service Layer → Repository → Entity, with DTOs for API contracts
- **Frontend:** Pages → Components, follow existing component and fetch patterns
- Match the style and structure of existing code in the codebase
- Do not introduce new frameworks or libraries without confirming with the participant


## Pre-installed Tools
- **Java 17** — Eclipse Adoptium Temurin (required version)
- **Spring Boot 3.2.5** with Spring Data JPA
- **Maven** — Java build tool
- **Node.js 24** — JavaScript runtime
- **npm / Yarn** — package managers
- **Python 3.12** — with pip and venv
- **PostgreSQL** — local database (auto-starts on boot)
- **gcloud** — Google Cloud SDK
- **Claude Code** — AI coding assistant (`claude` command)
- **Code-OSS** — VS Code in the browser


## Important Notes

- **PostgreSQL auto-starts** on workstation boot — no action needed
- **No passwords** — PostgreSQL uses trust authentication locally
- **Sessions persist** — if the workstation restarts, use `claude -r` to resume your last session
- **Java 17** is the required version (Temurin) — already configured
- **Node.js 24** is available for the React frontend