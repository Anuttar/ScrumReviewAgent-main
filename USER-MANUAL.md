# SARA — User Manual

SARA (Scrum Assistant for Reporting and Automation) is your AI-powered Agile assistant inside VS Code. This manual covers every feature, with example prompts and expected outputs.

> **First time?** See [SETUP-GUIDE.md](SETUP-GUIDE.md) for installation and configuration.

---

## Table of Contents

1. [Getting Started](#1-getting-started)
2. [Sprint Overview & Health Analysis](#2-sprint-overview--health-analysis)
3. [Developer Performance](#3-developer-performance)
4. [Burndown Charts](#4-burndown-charts)
5. [Team Capacity](#5-team-capacity)
6. [Carryover & Spillover Detection](#6-carryover--spillover-detection)
7. [Delivery Analysis (Epics & Features)](#7-delivery-analysis-epics--features)
8. [Retrospective Analysis](#8-retrospective-analysis)
9. [Bug Trend Analysis](#9-bug-trend-analysis)
10. [Pipeline Health](#10-pipeline-health)
11. [Work Item Management](#11-work-item-management)
12. [Work Item Decomposition](#12-work-item-decomposition)
13. [Email Drafting](#13-email-drafting)
14. [SharePoint Integration](#14-sharepoint-integration)
15. [Prompt Templates](#15-prompt-templates)
16. [Tips & Best Practices](#16-tips--best-practices)

---

## 1. Getting Started

### How to Open SARA

1. Open VS Code
2. Open **Copilot Chat** (`Ctrl+Shift+I`)
3. Click the agent picker dropdown at the top of the chat panel
4. Select **Sprint Review Analyst**
5. Type your question or command in natural language

### First Interaction

Try asking:

```
What is the current sprint?
```

SARA will return the active sprint name, start/end dates, and timeframe.

---

## 2. Sprint Overview & Health Analysis

Get a complete picture of the current or any specific sprint.

### Example Prompts

| What You Want | What to Ask |
|---------------|-------------|
| Full sprint report | *"Analyze the current sprint"* |
| Sprint health check | *"Give me a sprint health report"* |
| Quick status | *"What is the sprint status?"* |
| Specific sprint | *"Analyze Sprint 14"* |
| Planning check | *"Is our sprint realistically planned?"* |
| Sprint with capacity | *"Show sprint health with team capacity"* |

### What You Get

A structured report with these sections:

| Section | Content |
|---------|---------|
| 📊 Team Development Capacity | Per-member capacity table (from SharePoint) |
| 📋 Sprint Planning Overview | Capacity vs remaining work, utilization %, buffer |
| 🔄 Spillover Stories | Chronic (3+ sprints) and recent (2 sprints) carryovers |
| 📈 Sprint Burndown Snapshot | Visual PNG chart + pace analysis |
| 🚨 Risks & Observations | Blocked items, overloaded developers, positive signals |

### Sprint Health Verdict

| Utilization | Verdict | Meaning |
|-------------|---------|---------|
| < 85% | ✅ Realistically planned | Team has healthy buffer |
| 85–100% | ⚠️ At risk | Tight capacity, any disruption causes spillover |
| > 100% | 🔴 Overcommitted | More work than available capacity |

---

## 3. Developer Performance

Analyze how work is distributed across the team.

### Example Prompts

| What You Want | What to Ask |
|---------------|-------------|
| Team performance | *"Show developer performance this sprint"* |
| Workload distribution | *"How is work distributed across the team?"* |
| Individual stats | *"How many story points has each developer delivered?"* |
| Completion rates | *"Show story completion rates per developer"* |

### What You Get

A per-developer breakdown showing:
- Stories assigned / completed / in-progress / not started
- Story points delivered vs total assigned
- Workload distribution across the team

> SARA never singles out underperformers. The focus is on team health, balanced workload, and systemic patterns.

---

## 4. Burndown Charts

Generate visual sprint burndown charts with trend analysis.

### Example Prompts

| What You Want | What to Ask |
|---------------|-------------|
| Current burndown | *"Generate a burndown chart"* |
| With data export | *"Create burndown chart with CSV data"* |
| Specific date | *"Show burndown as of 2026-08-25"* |
| Specific sprint | *"Burndown chart for Sprint 13"* |

### What You Get

**Visual PNG Chart** containing:
- 🔵 Blue line = Ideal burndown (Mon–Fri working days only)
- 🔴 Red line = Actual development burndown
- Dashed vertical line = Today marker
- Gray dashed horizontal line = Scope line
- Stats annotation box with key metrics
- Legend and rotated day labels

**Summary Table:**

| Metric | Example |
|--------|---------|
| Initial Scope | 45 SP |
| Remaining Work | 18 SP |
| Ideal Remaining (Day 7) | 15 SP |
| Gap vs Ideal | +3 SP (behind) |
| Working Days Left | 3 |
| Required Daily Burn | 6 SP/day |
| Pace Status | Behind ideal pace |

**CSV Export** (optional): Day-by-day raw data for your own analysis.

---

## 5. Team Capacity

Understand available development capacity from SharePoint data.

> **Prerequisite:** SharePoint integration must be configured. See [SETUP-GUIDE.md](SETUP-GUIDE.md).

### Example Prompts

| What You Want | What to Ask |
|---------------|-------------|
| Current capacity | *"Show team capacity"* |
| Specific sprint | *"Get capacity for Sprint 15"* |
| Capacity vs work | *"Compare capacity to remaining work"* |

### What You Get

A capacity table showing:

| Column | Description |
|--------|-------------|
| Member | Team member name |
| Developer % | % of time allocated to development |
| Brutto | Total available days |
| Absent | Days off / leave |
| Netto | Net available days |
| Dev Capacity | Actual development capacity (person-days) |
| Comments | Notes (e.g., "on leave Mon–Wed") |

Plus a summary: Total Development Capacity, PO/Arch Capacity, Operative Capacity.

---

## 6. Carryover & Spillover Detection

Identify stories that have been carried forward across sprints.

### Example Prompts

| What You Want | What to Ask |
|---------------|-------------|
| All carryovers | *"Which stories have been carried over?"* |
| Chronic spillovers | *"Show stories in more than 3 sprints"* |
| Sprint history | *"Show sprint history for carryover detection"* |

### What You Get

Two categories:

| Category | Criteria | Action |
|----------|----------|--------|
| 🚨 Critical Chronic Spillovers | In 3+ sprints | Needs escalation or splitting |
| ⚠️ Recent Spillovers | In 2 sprints | Monitor closely |

Each item shows: Work item ID, title, sprint history, assigned developer.

---

## 7. Delivery Analysis (Epics & Features)

Analyze delivery progress for a specific Epic or Feature.

### Example Prompts

| What You Want | What to Ask |
|---------------|-------------|
| Epic delivery report | *"Analyze delivery of Epic #12345"* |
| Feature progress | *"How is Feature #67890 progressing?"* |
| Delivery KPIs | *"Show delivery KPIs for Epic #12345"* |

### What You Get

| Section | Content |
|---------|---------|
| 🎯 Epic/Feature Overview | ID, title, owner, dates, state, priority |
| 🚦 Delivery Health Snapshot | Overall status, schedule variance, scope stability, quality signal |
| 📦 Feature Breakdown | Table of all child features with state, effort, risk |
| 📈 Delivery KPIs | Completion %, removed features, effort logged, high-risk count |
| 🔎 Key Observations | What went well, watch areas, risks |
| 💡 Recommendations | Actionable coaching suggestions |

**Health signals use traffic-light emojis:**
- 🟢 On track / healthy
- 🟡 Watch area / slight concern
- 🔴 Risk / needs attention

---

## 8. Retrospective Analysis

Fetch and analyze team retrospective boards.

### Example Prompts

| What You Want | What to Ask |
|---------------|-------------|
| List retro boards | *"Show retrospective boards"* |
| Full retro analysis | *"Analyze the latest retrospective"* |
| Team sentiment | *"What came out of the last retro?"* |

### What You Get

- **Board listing:** All retro boards for the team
- **Full analysis:** Categorized "What Went Well" and "What Didn't Go Well" feedback with:
  - Thematic sub-headings (Team Collaboration, Feature Delivery, Build & Infrastructure, etc.)
  - Upvote counts and contributor analysis
  - Action items and ownership
  - SARA coaching insights and recommendations

**Feedback categories (What Went Well):**
- 🤝 Team Collaboration & Support
- 🚀 Feature Delivery & Engineering Excellence
- 🎤 Stakeholder Demo / Communication

**Feedback categories (What Didn't Go Well):**
- 🏗️ Build & Infrastructure
- 🧪 Environment & Testing
- 👥 Team Process
- 📋 Planning & Scope

---

## 9. Bug Trend Analysis

Track bug trends across sprints from Azure DevOps saved queries.

### Example Prompts

| What You Want | What to Ask |
|---------------|-------------|
| Bug trends | *"Show bug trend chart"* |
| Specific query | *"Get bug trends from query ID abc-123"* |

### What You Get

A bug trend chart showing total, active, and resolved bug counts per sprint/iteration. If no query ID is provided, SARA will ask for it.

> **Prerequisite:** You need a saved query in Azure DevOps that returns bug work items with iteration paths.

---

## 10. Pipeline Health

Monitor CI/CD pipeline reliability and performance.

### Example Prompts

| What You Want | What to Ask |
|---------------|-------------|
| List pipelines | *"Show all pipelines"* |
| Pipeline health | *"What's the health of pipeline MyBuild?"* |
| Recent runs | *"Show last 10 runs of pipeline 42"* |
| Health score | *"Rate the health of our build pipeline"* |

### What You Get

| Section | Content |
|---------|---------|
| ✅ Latest Run Summary | Run name, result, duration, build link |
| 📊 Recent Run Trend | Last 10 runs with results and dates |
| 📈 KPIs & Insights | Pass/fail/cancellation rates, recovery trend |
| ⚠️ Risks & Observations | Stability patterns, duration variance |
| 🎯 Recommendations | Root cause investigation, monitoring suggestions |

**Health Score (1–10):**

| Score | Criteria |
|-------|----------|
| 9–10 | >90% success rate, positive streak |
| 7–8 | 70–90% success rate |
| 4–6 | 40–70% success rate |
| 2–3 | 10–40% success rate |
| 1 | <10% success or 5+ consecutive failures |

---

## 11. Work Item Management

Create, update, query, and manage work items directly from chat.

### Viewing Work Items

| What You Want | What to Ask |
|---------------|-------------|
| Work item details | *"Show details of work item #12345"* |
| Check if exists | *"Does work item #99999 exist?"* |
| Search by title | *"Find work items about payment processing"* |
| Child items | *"Show children of Feature #12345"* |
| Comments | *"Show comments on work item #12345"* |
| Attachments | *"List attachments on #12345"* |
| Read attachment | *"Read the CSV attachment on #12345"* |

### Creating Work Items

| What You Want | What to Ask |
|---------------|-------------|
| Create a story | *"Create a User Story: As a user, I want to reset my password"* |
| Create a bug | *"Create a Bug: Login page shows 500 error on Firefox"* |
| Create a task | *"Create a Task under Story #12345: Update API documentation"* |

### Updating Work Items

| What You Want | What to Ask |
|---------------|-------------|
| Change state | *"Move #12345 to Active"* |
| Update points | *"Set story points to 5 on #12345"* |
| Assign | *"Assign #12345 to John Smith"* |
| Add comment | *"Add a comment to #12345: Discussed in refinement, ready for dev"* |
| Add tags | *"Add tag 'urgent' to #12345"* |

### Linking Work Items

| What You Want | What to Ask |
|---------------|-------------|
| Parent-child | *"Link #67890 as a child of #12345"* |
| Related items | *"Link #11111 and #22222 as related"* |

---

## 12. Work Item Decomposition

Break down Epics and Features into well-structured User Stories.

### Example Prompts

| What You Want | What to Ask |
|---------------|-------------|
| Decompose an epic | *"Decompose Epic #12345 into features"* |
| Break down feature | *"Break Feature #67890 into user stories"* |
| With strategy | *"Decompose #12345 using workflow slicing"* |

### How It Works

1. SARA fetches the parent work item's full details (description, acceptance criteria, existing children)
2. Analyzes the requirements using slicing strategies
3. Generates a full decomposition proposal with:
   - User Stories in "As a... I want... So that..." format
   - Acceptance criteria in Given/When/Then format
   - Story point estimates (1, 2, 3, 5, or 8 SP)
   - INVEST compliance check
   - Dependency analysis
4. **Presents the proposal and waits for your confirmation**
5. Only after you confirm, creates all items in Azure DevOps

### Slicing Strategies

| Strategy | How It Slices |
|----------|---------------|
| Workflow Slice | By user workflow steps (Create → Update → Approve → Close) |
| User Role Slice | By persona (Admin, End User, Reviewer) |
| Business Rule Slice | By individual business rules |
| Data Slice | By data domains (Customer, Product, Invoice) |
| Happy Path First | Simplest working solution first, then edge cases |
| Interface Slice | By channel (Web, Mobile, API) |
| Integration Slice | By external system (SAP, Email, API) |

---

## 13. Email Drafting

Create professional HTML emails from sprint reports — saved to your Outlook **Drafts folder** (never sent automatically).

### Example Prompts

| What You Want | What to Ask |
|---------------|-------------|
| Sprint review email | *"Draft a sprint review email"* |
| With recipients | *"Draft email to team@company.com with the sprint summary"* |
| With burndown | *"Draft sprint email with the burndown chart embedded"* |
| Full workflow | *"Analyze the sprint and then draft an email with the results"* |

### What You Get

A styled HTML email in Outlook Drafts containing:
- Professional header banner with sprint name and date
- All sprint analysis sections formatted for Outlook
- Styled tables, traffic-light indicators, and KPIs
- Embedded burndown chart (PNG) if generated earlier
- Professional footer

### Workflow

1. First, run a sprint analysis (SARA calls the analysis tools)
2. Then ask to draft the email
3. SARA formats the report as Outlook-compatible HTML
4. The email appears in your **Outlook Drafts** folder
5. Open Outlook → Drafts → review and send manually

> **Note:** Requires Outlook Desktop on Windows.

---

## 14. SharePoint Integration

Browse, search, and read documents from SharePoint Online.

> **Prerequisite:** SharePoint must be configured. See [SETUP-GUIDE.md](SETUP-GUIDE.md).

### Authentication

| What You Want | What to Ask |
|---------------|-------------|
| Sign in | *"Log in to SharePoint"* |
| Check status | *"Am I signed into SharePoint?"* |
| Sign out | *"Log out of SharePoint"* |

First login uses **device code flow**: SARA shows a code → you open `https://microsoft.com/devicelogin` → enter the code → sign in. Subsequent calls are automatic.

### Browsing & Searching

| What You Want | What to Ask |
|---------------|-------------|
| List sites | *"Show my SharePoint sites"* |
| Browse documents | *"List documents in Shared Documents"* |
| Browse subfolder | *"List files in the Team Capacity folder"* |
| Search | *"Search SharePoint for sprint planning template"* |
| Read a document | *"Read the content of Sprint 15 Capacity.xlsx"* |
| Recent changes | *"What documents changed recently?"* |
| List items | *"Show items from the Action Items list"* |

---

## 15. Prompt Templates

SARA includes 7 pre-built prompt templates for common workflows. These provide one-click access to frequent tasks.

| Prompt | Purpose |
|--------|---------|
| SARA Sprint Overview & Health Analysis | Full sprint health report |
| SARA Developer Performance Analysis | Per-developer metrics |
| SARA Burndown Chart Generation | Burndown chart with analysis |
| SARA Team Capacity Planning & Monitoring | Capacity and utilization |
| SARA Pipeline Health Analysis | CI/CD pipeline monitoring |
| SARA Email Drafting | Draft sprint email in Outlook |
| SARA SharePoint Document Context Support | SharePoint document access |

### How to Use Prompt Templates

1. Open Copilot Chat
2. Type `/` to see available prompts
3. Select a SARA prompt
4. The prompt pre-fills with the right instructions — just press Enter

---

## 16. Tips & Best Practices

### Getting Better Results

| Tip | Example |
|-----|---------|
| Be specific about the sprint | *"Analyze Sprint 14"* instead of *"Analyze the sprint"* |
| Chain requests | *"Analyze the sprint and then draft an email with the results"* |
| Ask for specific sections | *"Just show me the spillover stories"* |
| Provide work item IDs | *"Show details of #12345"* is faster than searching by title |
| Use follow-up questions | After analysis, ask *"Drill into Feature #67890"* |

### Common Multi-Step Workflows

**1. Sprint Review Meeting Prep:**
- *"Analyze the current sprint with capacity and burndown"*
- *"Draft a sprint review email with the analysis"*

**2. Risk Assessment:**
- *"Show carryover stories"*
- *"Which developers are overloaded?"*
- *"Are there any blocked items?"*

**3. Feature Delivery Tracking:**
- *"Analyze delivery of Epic #12345"*
- *"Drill into the high-risk features"*
- *"Draft a leadership summary email"*

**4. Sprint Planning Validation:**
- *"Show team capacity for next sprint"*
- *"Is our sprint planning realistic?"*

**5. Retrospective Review:**
- *"Analyze the latest retrospective"*
- *"What are the recurring themes?"*
- *"Draft a retro summary email"*

### What SARA Does NOT Do

- SARA **never sends emails** — drafts are saved to Outlook Drafts only
- SARA **never deletes** work items
- SARA **never criticizes individuals** — focus is on systemic patterns and team health
- SARA **always asks for confirmation** before creating work items from decomposition
- SARA does not have access to source code repositories or pull requests
