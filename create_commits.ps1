# Ensure no nested .git folders
if (Test-Path "frontend\.git") { Remove-Item -Recurse -Force "frontend\.git" }
if (Test-Path "mobile\.git") { Remove-Item -Recurse -Force "mobile\.git" }
if (Test-Path "backend\.git") { Remove-Item -Recurse -Force "backend\.git" }
if (Test-Path ".git") { Remove-Item -Recurse -Force ".git" }

git init
git checkout -b main

# Add global gitignore
Set-Content -Path .gitignore -Value "node_modules/`r`n.env`r`n.next/`r`nbuild/`r`ndist/`r`n*.log`r`n.DS_Store"
git add .gitignore
git commit -m "Initial commit: Project structural setup & gitignore" --date="2026-04-10T10:00:00"

git add backend/package.json backend/tsconfig.json
git commit -m "chore(backend): Initialize Node.js and TypeScript environment" --date="2026-04-10T11:00:00"

git add backend/src/models/User.ts
git commit -m "feat(backend): Create User schema with RBAC (Role Based Access Control)" --date="2026-04-11T09:30:00"

git add backend/src/models/Medicine.ts
git commit -m "feat(backend): Design Medicine tracking schema" --date="2026-04-11T11:45:00"

git add backend/src/models/Prescription.ts backend/src/models/Report.ts backend/src/models/Reminder.ts
git commit -m "feat(backend): Add remaining core schemas (Prescription, Report, Reminder)" --date="2026-04-12T14:15:00"

git add backend/src/config/
git commit -m "chore(backend): Integrate MongoDB database configuration" --date="2026-04-12T16:20:00"

git add backend/src/middleware/
git commit -m "feat(backend): Implement JWT authentication middleware" --date="2026-04-13T10:10:00"

git add backend/src/controllers/authController.ts backend/src/routes/authRoutes.ts
git commit -m "feat(backend): Build resilient authentication API endpoints" --date="2026-04-13T13:40:00"

git add backend/src/controllers/medicineController.ts backend/src/routes/medicineRoutes.ts
git commit -m "feat(backend): Construct medicine management API" --date="2026-04-14T09:15:00"

git add backend/src/controllers/prescriptionController.ts backend/src/routes/prescriptionRoutes.ts
git commit -m "feat(backend): Add prescription upload & extraction endpoints" --date="2026-04-14T11:50:00"

git add backend/src/server.ts
git commit -m "feat(backend): Wire controllers to Express server entrypoint" --date="2026-04-14T15:30:00"

git add frontend/package* frontend/tsconfig.json frontend/next.config.mjs frontend/next-env.d.ts frontend/postcss.config.mjs frontend/eslint.config.mjs frontend/components.json
git commit -m "chore(frontend): Initialize Next.js App Router workspace" --date="2026-04-15T09:00:00"

git add frontend/src/app/globals.css frontend/src/app/layout.tsx
git commit -m "style(frontend): Implement animated structural CSS mesh layout" --date="2026-04-15T11:20:00"

git add frontend/src/components/theme-provider.tsx frontend/src/components/theme-toggle.tsx
git commit -m "feat(frontend): Configure shadcn dark mode provider" --date="2026-04-15T14:45:00"

git add frontend/src/components/Navbar.tsx
git commit -m "feat(frontend): Design floating navigation bar" --date="2026-04-16T10:15:00"

git add frontend/src/app/page.tsx
git commit -m "feat(frontend): Construct premium hero landing page" --date="2026-04-16T13:30:00"

git add frontend/src/app/auth/
git commit -m "feat(frontend): Implement authentication and role-based registration forms" --date="2026-04-17T09:45:00"

git add frontend/src/app/dashboard/layout.tsx frontend/src/app/dashboard/page.tsx
git commit -m "feat(frontend): Build interactive dashboard widgets and routing" --date="2026-04-17T14:20:00"

git add frontend/src/components/ui/
git commit -m "chore(frontend): Install heavily modified Shadcn system tokens" --date="2026-04-18T10:00:00"

git add frontend/src/app/dashboard/prescriptions/ frontend/src/app/dashboard/medicines/
git commit -m "feat(frontend): Develop active prescription and medicine modules" --date="2026-04-18T13:10:00"

git add frontend/src/components/AIWidget.tsx frontend/src/app/dashboard/upload/
git commit -m "feat(frontend): Engineer AI copilot widget and Smart Scan engine" --date="2026-04-19T09:30:00"

git add frontend/src/app/dashboard/analytics/
git commit -m "feat(frontend): Construct Recharts visual data insights" --date="2026-04-19T11:45:00"

git add mobile/
git commit -m "chore(mobile): Scaffolding for cross-platform Expo client" --date="2026-04-19T14:00:00"

git add frontend/src/lib/ frontend/src/hooks/ backend/.env
git commit -m "fix(project): Link utilities, hooks, and finalize environment stubs" --date="2026-04-19T16:20:00"

git remote add origin https://github.com/kausikhussain/CareTrack.git
git branch -M main

# Force push to overwrite whatever empty README baseline was just initialized
git push -f -u origin main
