# SARA — Scrum Assistant for Reporting and Automation

An AI-powered Agile assistant for **VS Code** that connects to **Azure DevOps** and **SharePoint** to help Scrum Masters, Product Owners, and Engineering Leaders with sprint reporting, delivery analytics, retrospective analysis, and continuous improvement coaching.

Available on the **VS Code Marketplace** — install in one click and start analyzing your sprints.

---

## Documentation

| Document | Description |
|----------|-------------|
| **README.md** | This file — product overview and capabilities |
| **[SETUP-GUIDE.md](SETUP-GUIDE.md)** | Installation from Marketplace, Azure DevOps & SharePoint configuration |
| **[USER-MANUAL.md](USER-MANUAL.md)** | End-user manual — every feature, example prompts, workflows |

---

## Key Capabilities

| Area | What SARA Does |
|------|---------------|
| Sprint Analysis | Sprint overview, health verdict, completion rates, planning check |
| Developer Performance | Per-developer story points, workload distribution, completion rates |
| Burndown Charts | Annotated PNG burndown with ideal vs actual lines + CSV export |
| Carryover Detection | Flags stories in 2+ sprints, highlights chronic spillovers |
| Team Capacity | Fetches capacity from SharePoint, calculates utilization & buffer |
| Delivery Analysis | Epic/Feature-level KPIs, schedule variance, scope stability |
| Retrospective Analysis | Categorized retro feedback with sentiment insights |
| Bug Trend Analysis | Bug counts per release/sprint from saved queries |
| Pipeline Health | CI/CD pass rates, failure streaks, recovery signals |
| Work Item Management | Create, update, decompose, link, and comment on work items |
| Email Drafting | Styled HTML draft emails in Outlook (saved to Drafts, never sent) |
| SharePoint Integration | Browse documents, search files, read content, list items |

---

## Quick Start

### 1. Install from VS Code Marketplace

1. Open VS Code
2. Go to **Extensions** (`Ctrl+Shift+X`)
3. Search for **"SARA Scrum Review Agent"**
4. Click **Install**

Or install from the command line:

```
code --install-extension <publisher>.sara-scrum-review-agent
```

### 2. Configure Azure DevOps Credentials

1. Open Command Palette (`Ctrl+Shift+P`)
2. Run: **`SARA: Configure Azure DevOps Credentials`**
3. Enter your Organization URL, Project name, Team name, and PAT

> See [SETUP-GUIDE.md](SETUP-GUIDE.md) for where to find each of these values in Azure DevOps.

### 3. Install the Agent in Your Workspace

1. Open Command Palette (`Ctrl+Shift+P`)
2. Run: **`SARA: Install Sprint Review Analyst Agent in Workspace`**

### 4. Start Using SARA

1. Open **Copilot Chat** (`Ctrl+Shift+I`)
2. Select **Sprint Review Analyst** from the agent picker
3. Ask your question:

```
Analyze the current sprint
Show developer performance
Which stories are carried over?
Draft a sprint review email
```

---

## How It Works

SARA is a VS Code extension that bundles an MCP (Model Context Protocol) server. When you open Copilot Chat and select the Sprint Review Analyst agent, the extension starts the MCP server automatically. The agent discovers 37 available tools and calls them as needed to fetch data from your Azure DevOps boards and SharePoint sites.

### Architecture

```
┌─────────────────────┐                ┌──────────────────┐
│                     │   REST API     │                  │
│                     │◄──────────────►│  Azure DevOps    │
│  VS Code            │                │  Server / Cloud  │
│  ┌────────────────┐ │                └──────────────────┘
│  │ SARA Extension │ │
│  │ ┌────────────┐ │ │                ┌──────────────────┐
│  │ │ MCP Server │ │ │   Graph API    │                  │
│  │ │ (37 tools) │──┼──◄────────────►│  SharePoint      │
│  │ └────────────┘ │ │                │  Online          │
│  └────────────────┘ │                └──────────────────┘
│                     │
│  ┌────────────────┐ │                ┌──────────────────┐
│  │ Copilot Chat   │ │   COM / Draft  │                  │
│  │ (AI Agent)     │──┼──────────────►│  Outlook Desktop │
│  └────────────────┘ │                │  (Drafts folder) │
│                     │                └──────────────────┘
└─────────────────────┘
```

### Data Flow

1. **You ask a question** in Copilot Chat (e.g., *"Analyze the current sprint"*)
2. **The AI agent** determines which tools to call
3. **The MCP server** calls Azure DevOps REST APIs and/or SharePoint Graph APIs
4. **Results flow back** to the AI for analysis, formatting, and response
5. **All processing is local** — the MCP server runs inside VS Code as a child process

### Data Sources

| Source | What SARA Fetches | Authentication |
|--------|------------------|----------------|
| **Azure DevOps** | Sprints, work items, pipelines, retrospectives | Personal Access Token (PAT) |
| **SharePoint Online** | Team capacity files, project documents | Microsoft device code login |
| **Outlook Desktop** | Creates email drafts (never sends) | Local COM automation |

---

## Available Capabilities (37 Tools)

### Sprint & Board Analysis

| Capability | Description |
|------------|-------------|
| Current Sprint Info | Active sprint name, dates, and timeframe |
| Sprint Work Items | All stories, tasks, and bugs in a sprint |
| Sprint Burndown | PNG burndown chart with ideal/actual lines, stats, and CSV export |
| Sprint History | Carryover detection across multiple sprints |
| Team Capacity | Team allocation from SharePoint capacity files |
| Sprint Iterations | All past, current, and future sprint iterations |
| Developer Performance | Per-developer metrics and story points |

### Work Item Management

| Capability | Description |
|------------|-------------|
| View Work Item Details | Full field details for any work item |
| View Child Items | Child items of a parent work item |
| View Comments | Discussion/comments on a work item |
| View Attachments | List and read attachments on a work item |
| Check Work Item | Verify existence and get basic info |
| Search Work Items | Search by title or description |
| Create Work Items | Create stories, bugs, tasks, features |
| Update Work Items | Update fields on existing work items |
| Link Work Items | Create Parent/Child, Related, and other links |
| Manage Comments | Add, update, or delete comments |
| Decompose Work Items | Analyze Epics/Features for decomposition |
| Bulk Create | Create multiple child work items at once |

### Delivery & Analytics

| Capability | Description |
|------------|-------------|
| Delivery Analysis | Epic/Feature delivery KPIs, health, and observations |
| Bug Trend Charts | Bug counts per release from saved queries |

### Pipeline & CI/CD

| Capability | Description |
|------------|-------------|
| List Pipelines | All pipelines in the project |
| Pipeline Runs | Recent runs of a specific pipeline |
| Pipeline Health | Success rate, streaks, and reliability metrics |

### Retrospective

| Capability | Description |
|------------|-------------|
| Retro Boards | List retrospective boards for a team |
| Retro Analysis | Full analysis with categorized feedback |

### Email & Reporting

| Capability | Description |
|------------|-------------|
| Draft Email | Create styled HTML draft in Outlook (not sent) |

### SharePoint Integration

| Capability | Description |
|------------|-------------|
| Authentication | Sign in / out / check status via device code flow |
| Browse Documents | List documents in a document library |
| Search Documents | Search documents by keyword |
| Read Documents | Get content or metadata of a specific document |
| List Sites | List accessible SharePoint sites |
| List Items | Get items from a SharePoint list |
| Recent Changes | Recently modified documents |

---

## Prompt Templates

SARA includes 7 pre-built prompt templates for common workflows. Type `/` in Copilot Chat to access them:

| Prompt | Purpose |
|--------|---------|
| SARA Sprint Overview & Health Analysis | Full sprint health report |
| SARA Developer Performance Analysis | Per-developer metrics |
| SARA Burndown Chart Generation | Burndown chart with analysis |
| SARA Team Capacity Planning & Monitoring | Capacity and utilization |
| SARA Pipeline Health Analysis | CI/CD pipeline monitoring |
| SARA Email Drafting | Draft sprint email in Outlook |
| SARA SharePoint Document Context Support | SharePoint document access |

---

## Requirements

| Requirement | Details |
|-------------|---------|
| **VS Code** | v1.101.0 or later |
| **GitHub Copilot** | Active subscription |
| **Azure DevOps** | Server 2020+ or Azure DevOps Services |
| **Node.js** | v18.0.0+ (bundled with most systems) |
| **Outlook Desktop** | *(Optional)* For email draft creation |
| **SharePoint Online** | *(Optional)* For team capacity and document access |

---

## Security & Privacy

- Your **PAT is stored in the OS keychain** via VS Code's secure secret storage — never in plain text
- **SharePoint tokens** are cached locally with restricted file permissions
- The **MCP server runs locally** inside VS Code — no data is sent to external services beyond Azure DevOps and Microsoft Graph
- **Email drafts are saved to Outlook Drafts** — nothing is ever sent automatically
- SARA **never deletes** work items and **always asks for confirmation** before creating them

---

## License

Internal use only.
