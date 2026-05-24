# PrepForge Render Keep-Alive Cron

A standalone, lightweight keep-alive cron script that runs in GitHub Actions to keep your Render API hobby service active during configured hours, with randomized intervals to emulate organic traffic patterns.

## 🚀 Setup Instructions

1. **Create a new private GitHub Repository** (e.g. `prepforge-keep-alive`).
2. **Push this folder to that new repository**:
   ```bash
   git init
   git add .
   git commit -m "initial commit"
   git branch -M main
   git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```
3. **Configure the target Render URL** (Optional but recommended):
   - Go to your new GitHub repository's **Settings** -> **Secrets and variables** -> **Actions**.
   - Click **New repository secret**.
   - Name: `RENDER_URL`
   - Value: `https://your-backend-app.onrender.com/api/health`

## ⚙️ Customization

- **Timezone**: You can change the timezone by editing the `TIMEZONE` env variable in `.github/workflows/keep-alive.yml`.
- **Active Hours**: Edit the `ACTIVE_WINDOWS` array in `ping.js` to change when pings are allowed to run (uses 24-hour hour blocks).
