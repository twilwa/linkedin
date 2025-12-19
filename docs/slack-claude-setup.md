# Setting Up Claude in Slack - Team Guide

This guide walks you through setting up Claude so you can chat with it directly in Slack, just like messaging a coworker.

## What You'll Be Able To Do

Once set up, you can:
- Ask Claude questions in Slack DMs or channels
- Request work items, content drafts, research, etc.
- Connect Claude to GitHub repos for code-related tasks (optional)

---

## Part 1: Getting Claude in Your Slack DMs (No GitHub Required)

### Step 1: Find Claude in Slack

1. Open Slack
2. In the left sidebar, click **"Add apps"** (or search "Claude" in the search bar)
3. Look for **"Claude by Anthropic"**
4. Click **Add** or **Install**

> **Note:** If you don't see Claude available, ask a Workspace Admin to install it first (see Part 3 below).

### Step 2: Start Chatting

1. Once added, Claude will appear in your **Apps** section in the left sidebar
2. Click on **Claude** to open a DM
3. Just type your message and hit send!

**Example messages you can send:**
- "Help me draft a LinkedIn post about our new product launch"
- "Summarize the key points from this article: [paste link]"
- "Give me 5 creative tagline ideas for our Q1 campaign"

---

## Part 2: Connecting Claude to GitHub (For Code/Repo Tasks)

This is **optional** - only needed if you want Claude to create pull requests, edit code, or work directly with repositories.

### Step 1: Create a GitHub Account

1. Go to [github.com](https://github.com)
2. Click **Sign up**
3. Use your work email
4. Choose a username (e.g., `tara-tribeinc`)
5. Complete the signup process

### Step 2: Get Added to the Team's GitHub Organization

Ask a team admin (like @yikes) to:
1. Invite you to the GitHub organization
2. Give you access to the relevant repositories

You'll receive an email invitation - click **Accept** to join.

### Step 3: Connect GitHub to Slack Claude

1. In Slack, DM Claude: `connect github`
2. Claude will send you an authorization link
3. Click the link and authorize the connection
4. Select which repositories Claude can access

### Step 4: Create/Select an Environment

Once connected, you can tell Claude which repo to work with:

```
@Claude use repo twilwa/linkedin
```

Or create a new environment:
```
@Claude create environment for my-new-project
```

---

## Part 3: For Workspace Admins - Installing Claude

If Claude isn't available in your workspace yet:

### Step 1: Install the Claude Slack App

1. Go to [Anthropic's Claude for Slack page](https://anthropic.com/claude-for-slack) or search "Claude" in the Slack App Directory
2. Click **Add to Slack**
3. Review the permissions and click **Allow**
4. Select which channels Claude can access (or allow all)

### Step 2: Configure Workspace Settings

1. Go to **Slack Admin Settings** > **Apps**
2. Find Claude and click **Settings**
3. Choose who can use Claude:
   - Everyone in workspace
   - Specific channels only
   - Specific user groups

### Step 3: Set Up GitHub Integration (Optional)

For Claude to work with code:

1. Install the **Claude GitHub App** from [github.com/apps/claude](https://github.com/apps/claude)
2. Select which repositories Claude can access
3. Authorize the connection

---

## Tips for Using Claude in Slack

### Be Specific
Instead of: "Write something for LinkedIn"

Try: "Write a 150-word LinkedIn post announcing our partnership with Acme Corp, focusing on how it benefits our customers. Use a professional but friendly tone."

### Use Threads
- Start a thread for multi-step tasks
- Claude remembers context within a thread
- Keeps channels clean

### Tag Claude in Channels
In a public channel: `@Claude can you summarize the key points from today's meeting notes?`

### Common Commands
| What You Want | What to Say |
|---------------|-------------|
| Draft content | "Write a [type] about [topic]" |
| Edit/improve | "Make this more [professional/casual/concise]" |
| Research | "Find information about [topic]" |
| Summarize | "Summarize this: [paste text/link]" |
| Brainstorm | "Give me 10 ideas for [topic]" |

---

## Troubleshooting

### "I can't find Claude in Slack"
- Ask a Workspace Admin to install the Claude app
- Check if your user role has permission to use apps

### "Claude isn't responding"
- Make sure you're in a DM with Claude or @mentioning it in channels
- Try refreshing Slack
- Check if there are any workspace-wide app restrictions

### "GitHub connection isn't working"
- Make sure you accepted the GitHub organization invite
- Try disconnecting and reconnecting: DM Claude `disconnect github` then `connect github`
- Ask an admin to verify your repository permissions

---

## Need Help?

- **Slack issues:** Ask in #help or contact a Workspace Admin
- **GitHub access:** Message @yikes or your team lead
- **Claude questions:** Just ask Claude! It can explain its own features

---

*Last updated: December 2024*
