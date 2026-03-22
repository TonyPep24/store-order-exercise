# Deploy to Azure Static Web Apps

**Path A – Azure portal linked to GitHub (recommended)**
1) Create a GitHub repo and push these files.
2) Azure portal → Static Web Apps → Create → Source: GitHub → pick repo/branch.
3) Set App location `/`, Output location blank, API location blank.
4) Finish: Azure adds a workflow and deploys; get the live URL.

**Path B – Provided workflow with token secret**
1) Create SWA in portal with Source: Other.
2) In SWA Overview → Manage deployment token → copy token.
3) In GitHub repo Settings → Secrets → Actions → New secret: `AZURE_STATIC_WEB_APPS_API_TOKEN`.
4) Push to `main` to deploy.
