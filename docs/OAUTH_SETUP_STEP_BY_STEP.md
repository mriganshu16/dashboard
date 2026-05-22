# Connect GitHub & Jira — step by step (beginner)

You are **not** pasting anything into the Karzalay website by hand. You:

1. Create two small “apps” on GitHub and Atlassian (free).
2. Copy **two codes** from each site into **one file on your computer**: `.env`
3. Restart the dev server.
4. Click **Connect** in the browser and log in with GitHub/Jira (that part is automatic).

---

## Part 0 — Open the file where you paste codes

1. In Cursor, open the project folder:  
   `/Users/mriganshubora/virtual-office`
2. In the left file tree, click: **`.env`**  
   (same folder as `package.json` — **not** `.env.example`)
3. Scroll to the **Integrations** section. You will edit **only the empty quotes** on these lines:

| Line in `.env` | What you paste |
|----------------|----------------|
| `GITHUB_CLIENT_ID=""` | GitHub **Client ID** |
| `GITHUB_CLIENT_SECRET=""` | GitHub **Client secret** |
| `ATLASSIAN_CLIENT_ID=""` | Atlassian **Client ID** |
| `ATLASSIAN_CLIENT_SECRET=""` | Atlassian **Secret** |

**Do not change** the `GITHUB_REDIRECT_URI` or `JIRA_REDIRECT_URI` lines — they are already correct for local dev.

**Example** after you paste (use your real values, not these):

```env
GITHUB_CLIENT_ID="Iv1.abc123xyz"
GITHUB_CLIENT_SECRET="a1b2c3d4e5f6secretonlyyouknow"
```

4. **Save** the file: `Cmd + S` (Mac) or `Ctrl + S` (Windows).

---

## Part 1 — GitHub (get Client ID + Secret)

### Step 1.1 — Open GitHub developer settings

1. Open a browser.
2. Go to: **https://github.com/settings/developers**
3. Log in to GitHub if asked.

### Step 1.2 — Create a new OAuth App

1. Click the tab **OAuth Apps** (not “GitHub Apps”).
2. Click the green button **New OAuth App**.
3. Fill the form **exactly**:

| Field | What to type |
|-------|----------------|
| **Application name** | `Karzalay Local` (any name is fine) |
| **Homepage URL** | `http://localhost:3000` |
| **Authorization callback URL** | `http://localhost:3000/api/integrations/github/callback` |

4. Click **Register application**.

### Step 1.3 — Copy into `.env`

1. On the app page you now see **Client ID** — copy it.
2. In Cursor `.env`, paste it between the quotes on line `GITHUB_CLIENT_ID=""`  
   Example: `GITHUB_CLIENT_ID="Iv1.something"`
3. Click **Generate a new client secret** on GitHub (you may need your password).
4. Copy the secret **immediately** (GitHub shows it only once).
5. Paste into `GITHUB_CLIENT_SECRET=""` in `.env`.
6. **Save** `.env`.

---

## Part 2 — Jira / Atlassian (get Client ID + Secret)

You need a **Jira Cloud** account (free at atlassian.com). If you only use Jira at work, use that login.

### Step 2.1 — Open Atlassian developer console

1. Go to: **https://developer.atlassian.com/console/myapps/**
2. Log in with your Atlassian account.

### Step 2.2 — Create an OAuth 2.0 app

1. Click **Create** → choose **OAuth 2.0 integration** (not “Forge”).
2. **App name:** `Karzalay Local` (any name).
3. Accept terms → **Create**.
4. You land on the app’s settings.

### Step 2.3 — Set callback URL

1. Find **Authorization** or **Callback URL** / **Redirect URL**.
2. Click **Add** or **Configure**.
3. Add this URL **exactly** (copy-paste):

   `http://localhost:3000/api/integrations/jira/callback`

4. Save.

### Step 2.4 — Add permissions (scopes)

**Important:** You will **not** see `offline_access` in the Atlassian console. That is normal.
Our app requests it automatically when you click Connect. You only add **Jira** permissions here.

1. In the left menu, click **Permissions**.
2. Find **Jira API** in the list → click **Add** (if Jira is not listed yet) or **Configure**.
3. In the scope list, **Add** these two (names must match):

   - `read:jira-work` — often labeled like “View Jira issue data”
   - `write:jira-work` — often labeled like “Create and manage issues”

4. Click **Save** / close the dialog.

**If you only see checkboxes with long sentences** (not `read:jira-work`):
- Enable anything that says **read** or **view** issues
- Enable anything that says **write** or **create/edit** issues  
That is enough for local testing.

**Do not search for `offline_access`** — it is not a checkbox in Permissions.

### Step 2.5 — Copy into `.env`

1. On the app overview, find **Client ID** — copy → paste into `ATLASSIAN_CLIENT_ID=""`.
2. Find **Secret** — click **View** or **Generate** if needed — copy → paste into `ATLASSIAN_CLIENT_SECRET=""`.
3. **Save** `.env`.

---

## Part 3 — Restart the app (required)

The server only reads `.env` when it starts.

1. In the terminal where `npm run dev` is running, press **Ctrl + C** to stop it.
2. Start again:

```bash
cd /Users/mriganshubora/virtual-office
npm run dev
```

3. Wait until you see something like: `Ready on http://localhost:3000`

---

## Part 4 — Connect in the browser (not paste tokens here)

This step uses **login in the browser** — you do **not** type Client ID/Secret on the website.

1. Open: **http://localhost:3000/karzalay/me**  
   (or log in first at `/login`, then go there)
2. Under **GitHub**, click **Connect →**
3. GitHub opens → click **Authorize** with **your** GitHub account
4. You return to Karzalay; GitHub should show **Connected**
5. Under **Jira**, click **Connect →**
6. Atlassian opens → pick your **Jira site** (e.g. `yourteam.atlassian.net`) → **Accept**
7. Jira should show **Connected**

If GitHub still says “Not connected”, go to **http://localhost:3000/dashboard/settings** and click **Connect GitHub** again.

---

## Part 5 — See real data (after connect)

### GitHub PRs

1. Go to **Settings** in the dashboard: `/dashboard/settings`
2. Scroll to **GitHub repos**
3. Type your repo as `your-github-username/virtual-office` (or your fork) → **Add repo**
4. Open **Code**: `/dashboard/code` — open PRs should appear if you have any.

### Jira tasks

1. Open **Tasks**: `/dashboard/tasks`
2. You should see issues from your Jira (assigned to you if the API filters that way).

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| GitHub “page not found” when Connect | `.env` still has empty `GITHUB_CLIENT_ID` — finish Part 1 and Part 3 |
| Yellow banner “OAuth not configured” | Fill `.env`, **save** (Cmd+S), restart `npm run dev` |
| **“You don’t have access to this app” / “only the owner”** | See **Jira: development app** section below |
| Jira connects but no issues | You may have no open issues, or wrong Jira site selected at authorize |
| Changed `.env` but nothing changed | You forgot **Part 3** (restart dev server) |
| Secret lost on GitHub | Generate a **new** client secret on GitHub and update `.env` |

### Jira: “You don’t have access to this app” (development mode)

Atlassian blocks everyone except the **Atlassian account that created the OAuth app** until you turn on sharing.

**Fix A — Use the owner account (easiest for solo dev)**

1. Remember which email you used at https://developer.atlassian.com/console/myapps/ to create the app.
2. When you click **Connect Jira**, log in with **that same email** (not a different work/personal Atlassian account).
3. Accept access to your Jira site.

**Fix B — Allow any Atlassian account (teammates / different login)**

1. Go to https://developer.atlassian.com/console/myapps/
2. Open your app → left menu **Distribution**
3. Turn **Enable sharing** **ON**
4. Save
5. Try **Connect Jira** again with the account you want to use

You do **not** need Marketplace approval for local testing — sharing is enough.

---

## What goes where (quick reference)

```
GitHub website  →  Client ID + Secret  →  .env file  →  restart dev  →  Connect button in browser
Atlassian site  →  Client ID + Secret  →  .env file  →  restart dev  →  Connect button in browser
```

**Never** commit `.env` to GitHub or share Client Secret in chat — treat it like a password.
