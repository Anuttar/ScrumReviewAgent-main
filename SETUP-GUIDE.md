# SARA — Setup Guide

Complete installation and configuration guide for SARA. Follow each section in order.

---

## Table of Contents

1. [Prerequisites](#1-prerequisites)
2. [Installation](#2-installation)
3. [Azure DevOps Configuration](#3-azure-devops-configuration)
4. [Configure SARA Credentials](#4-configure-sara-credentials)
5. [Install the Agent in Your Workspace](#5-install-the-agent-in-your-workspace)
6. [SharePoint Configuration (Optional)](#6-sharepoint-configuration-optional)
7. [Email Drafting (Optional)](#7-email-drafting-optional)
8. [Verification](#8-verification)
9. [Troubleshooting](#9-troubleshooting)

---

## 1. Prerequisites

| Requirement | Details |
|-------------|---------|
| **VS Code** | v1.101.0 or later |
| **GitHub Copilot** | Active subscription (Copilot Individual, Business, or Enterprise) |
| **Azure DevOps** | Azure DevOps Services (cloud) or Azure DevOps Server 2020+ (on-premises) |
| **Outlook Desktop** | *(Optional)* Any version — for email draft creation |

---

## 2. Installation

### Install from VS Code Marketplace

1. Open VS Code
2. Go to **Extensions** (`Ctrl+Shift+X`)
3. Search for **"SARA Scrum Review Agent"**
4. Click **Install**
5. Reload VS Code if prompted

### Install from VSIX File

If you received a `.vsix` file from your team:

1. Open VS Code
2. Go to **Extensions** (`Ctrl+Shift+X`)
3. Click the `...` menu (top-right of Extensions panel)
4. Select **Install from VSIX...**
5. Browse to and select the `.vsix` file
6. Reload VS Code if prompted

---

## 3. Azure DevOps Configuration

SARA needs **four values** from Azure DevOps to connect. Here's exactly where to find each one.

### 3.1 Organization URL

**What it is:** The base URL of your Azure DevOps organization or server.

**How to find it:**

| Type | Where to Look | Example |
|------|---------------|---------|
| **Cloud** | Browser address bar when logged into Azure DevOps | `https://dev.azure.com/contoso` |
| **On-premises** | Ask your DevOps admin, or check the browser URL | `http://tfs-server:8080/tfs/DefaultCollection` |

**Steps:**
1. Open Azure DevOps in your browser
2. Look at the address bar — the URL before the project name is your Organization URL
3. Example: if you see `https://dev.azure.com/contoso/MyProject/...`, the org URL is `https://dev.azure.com/contoso`

### 3.2 Project Name

**What it is:** The exact name of your Azure DevOps project (case-sensitive).

**How to find it:**
1. Log in to Azure DevOps
2. Look at the **top-left project selector** — it shows the current project name
3. Or look at the URL: `https://dev.azure.com/contoso/`**`MyProject`**`/...`
4. Copy the exact name as shown

### 3.3 Team Name

**What it is:** The exact name of your team within the project (case-sensitive).

**How to find it:**
1. Go to Azure DevOps → your project
2. Click **Project Settings** (gear icon, bottom-left corner)
3. Under **General**, click **Teams**
4. You'll see a list of all teams — copy the exact name of your team

> The default team is usually named `{ProjectName} Team` (e.g., `MyProject Team`).

### 3.4 Personal Access Token (PAT)

**What it is:** A secure token that lets SARA access your Azure DevOps data.

**How to create it:**
1. In Azure DevOps, click your **profile icon** (top-right corner)
2. Select **Personal Access Tokens**
3. Click **+ New Token**
4. Fill in:

| Setting | Value |
|---------|-------|
| **Name** | `SARA Sprint Agent` (or any name you prefer) |
| **Organization** | Select your organization |
| **Expiration** | Set an appropriate expiry (max 1 year) |
| **Scopes** | Select **Custom defined**, then enable the scopes below |

5. Click **Create**
6. **Copy the token immediately** — you will not see it again after closing the dialog

**Required PAT Scopes:**

| Scope | Access Level | What SARA Uses It For |
|-------|-------------|----------------------|
| **Work Items** | Read & Write | Fetch sprint data, create/update/decompose work items |
| **Build** | Read | Pipeline health, build run data |
| **Project and Team** | Read | Sprint iterations, team information |

> **Security:** Never share or commit your PAT. SARA stores it securely in your OS keychain via VS Code's secret storage.

---

## 4. Configure SARA Credentials

Once the extension is installed, configure your Azure DevOps connection:

1. Open **Command Palette** (`Ctrl+Shift+P`)
2. Run: **`SARA: Configure Azure DevOps Credentials`**
3. Enter the four values when prompted:
   - **Step 1/4:** Organization URL
   - **Step 2/4:** Project name
   - **Step 3/4:** Team name
   - **Step 4/4:** Personal Access Token

Your PAT is stored securely in the OS keychain (Windows Credential Manager / macOS Keychain / Linux Secret Service). It is never stored in plain text.

> You can re-run this command at any time to update your credentials.

---

## 5. Install the Agent in Your Workspace

To make the Sprint Review Analyst agent available in Copilot Chat:

1. Open **Command Palette** (`Ctrl+Shift+P`)
2. Run: **`SARA: Install Sprint Review Analyst Agent in Workspace`**
3. This adds the agent definition to your workspace

After installation, open **Copilot Chat** (`Ctrl+Shift+I`) and you should see **Sprint Review Analyst** in the agent picker dropdown.

---

## 6. SharePoint Configuration (Optional)

SharePoint integration enables SARA to fetch team capacity files and browse project documents. This is optional — all sprint analysis features work without it.

### 6.1 What You Need

| Value | Where to Find It | Example |
|-------|------------------|---------|
| **SharePoint Site URL** | Open SharePoint in browser → navigate to your team site → copy URL up to the site name | `https://contoso.sharepoint.com/sites/MyTeamSite` |
| **Azure AD Tenant ID** | Azure Portal → Azure Active Directory → Overview → Tenant ID | `12345678-abcd-1234-abcd-123456789012` |

**Finding the Tenant ID:**
1. Go to [portal.azure.com](https://portal.azure.com)
2. Navigate to **Azure Active Directory** → **Overview**
3. Copy the **Tenant ID** (a GUID)
4. Alternatively, ask your IT admin for the tenant ID

### 6.2 Configure SharePoint in SARA

The SharePoint Site URL and Tenant ID can be set in VS Code Settings:

1. Open **Settings** (`Ctrl+,`)
2. Search for **"SARA"**
3. Fill in:
   - **SharePoint Site URL** — your team's SharePoint site URL
   - **Graph Tenant ID** — your Azure AD tenant ID

### 6.3 First-Time Authentication

SharePoint uses **device code login** — no custom Azure AD app registration is needed.

1. In Copilot Chat, ask SARA: *"Log in to SharePoint"*
2. SARA will display a **device code** and a URL
3. Open `https://microsoft.com/devicelogin` in your browser
4. Enter the code and sign in with your organizational account
5. Once signed in, SARA confirms the login

Subsequent calls are automatic — SARA silently refreshes the token.

**Required permissions (typically pre-consented in most organizations):**

| Permission | Purpose |
|-----------|---------|
| `User.Read` | Identify the signed-in user |
| `Sites.Read.All` | Read SharePoint site content |
| `Files.Read.All` | Read documents from document libraries |

> If your organization blocks the app, ask your Azure AD admin to grant consent.

### 6.4 Team Capacity Files

For SARA to fetch team capacity data, your SharePoint document library should contain capacity files in a folder structure like:

```
Shared Documents/
  └── Team Capacity/
      ├── Sprint 14 Capacity.xlsx
      ├── Sprint 15 Capacity.xlsx
      └── ...
```

Expected Excel columns: **Member**, **Developer %**, **Brutto**, **Absent**, **Netto**, **Dev Capacity**, **Comments**.

---

## 7. Email Drafting (Optional)

SARA can create professional HTML draft emails in Outlook. The email is saved to your **Outlook Drafts folder** and is **never sent automatically**.

### Requirements

| Requirement | Details |
|-------------|---------|
| **Outlook Desktop** | Must be installed and running on your machine |
| **Windows** | Email drafting uses Outlook desktop automation (Windows only) |

### How It Works

1. Ask SARA to analyze a sprint
2. Then ask: *"Draft a sprint review email"*
3. SARA creates a styled HTML email with your analysis
4. The email appears in your **Outlook → Drafts** folder
5. Open Outlook, review the draft, and send it manually

> On systems where Outlook automation is restricted, SARA will generate the HTML content that you can copy-paste into a new email.

---

## 8. Verification

After completing the setup, verify everything works:

1. Open **Copilot Chat** (`Ctrl+Shift+I`)
2. Select **Sprint Review Analyst** from the agent picker
3. Ask: *"What is the current sprint?"*
4. SARA should return your active sprint's name, start date, end date, and timeframe

If SARA returns sprint data successfully, your setup is complete.

**To verify SharePoint (if configured):**
- Ask: *"Log in to SharePoint"*
- Complete the device code login
- Ask: *"Show my SharePoint sites"*

---

## 9. Troubleshooting

### Common Issues

| Problem | Cause | Solution |
|---------|-------|----------|
| Agent not visible in Copilot Chat | Agent not installed in workspace | Run `SARA: Install Sprint Review Analyst Agent in Workspace` |
| "Credentials not configured" | Missing Azure DevOps setup | Run `SARA: Configure Azure DevOps Credentials` |
| `401 Unauthorized` from Azure DevOps | PAT expired or has wrong scopes | Create a new PAT with the required scopes (see Section 3.4) |
| `404 Not Found` for sprint data | Wrong project or team name | Verify exact names (case-sensitive) in Azure DevOps Project Settings → Teams |
| SharePoint login fails | Wrong tenant ID or app is blocked | Verify tenant ID; ask Azure AD admin to grant consent |
| Email draft not created | Outlook not installed or not running | Ensure Outlook Desktop is open on your machine |
| No sprint data returned | No active sprint iteration | Check Azure DevOps Boards → Sprints to confirm an active sprint exists |

### Network Requirements

SARA communicates with these endpoints — ensure they are accessible from your network:

| Endpoint | Purpose | Required? |
|----------|---------|-----------|
| Your Azure DevOps URL | Sprint data, work items, pipelines | Yes |
| `login.microsoftonline.com` | Authentication for SharePoint | Only if SharePoint is configured |
| `graph.microsoft.com` | SharePoint document access | Only if SharePoint is configured |

### Re-Configuring Credentials

To update your credentials at any time:
1. Open **Command Palette** (`Ctrl+Shift+P`)
2. Run: **`SARA: Configure Azure DevOps Credentials`**
3. Enter the new values

### Getting Support

If you encounter issues not listed here, check:
1. The **Output** panel in VS Code (`Ctrl+Shift+U`) for error details
2. Ensure your Azure DevOps PAT has not expired
3. Ensure your project and team names match exactly (case-sensitive) what's shown in Azure DevOps
