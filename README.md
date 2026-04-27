# ConstructCo Dashboard

A fully functional, single-page data visualization dashboard for the Ch06_ConstructCo relational database. This application provides analytics-style insights into project assignments, employee performance, and company financials.

## 🚀 Features

- **Dashboard Overview**: Key metrics (Total Charges, Hours, Assignments) and visual breakdowns using Recharts.
- **Project Management**: Detailed view for each project with manager info, hours distribution, and assigned personnel.
- **Employee Roster**: Searchable list of all employees with expandable assignment history and total performance metrics.
- **Assignments Ledger**: Full historical log of all work assignments with project filtering and multi-column sorting.
- **Modern UI**: Clean, professional design built with Tailwind CSS, following a custom color palette.

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS v3
- **Charts**: Recharts
- **Icons**: Lucide React
- **Routing**: React Router DOM v6
- **Data**: Local JSON (src/data/db.json)

## 📦 Installation & Setup

### Prerequisites
- Node.js v18+
- npm or yarn

### Steps
1. **Clone the repository** (or copy the project files).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Data Source**:
   The application reads data from `src/data/db.json`. Ensure this file exists in the specified directory. This file contains the relational data for employees, jobs, projects, and assignments.
4. **Run Locally**:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## 🏗️ Building for Production

To create a production-ready bundle:
```bash
npm run build
```
The output will be generated in the `dist/` folder.

## 🚀 Deployment to Vercel

### Option A: Manual Upload
1. Run `npm run build`.
2. Drag and drop the `dist/` folder onto the [Vercel Dashboard](https://vercel.com/new).

### Option B: Git Integration
1. Push your code to a GitHub/GitLab/Bitbucket repository.
2. Connect the repository on Vercel.
3. Configure the build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Deploy!

## 📂 Project Structure

```
constructco-dashboard/
├── public/              # Static assets
├── src/
│   ├── components/      # UI components (Sidebar, StatCard, etc.)
│   │   └── charts/      # Recharts implementations
│   ├── data/            # Source db.json file
│   ├── hooks/           # Custom data access hooks (useData.js)
│   ├── pages/           # Page-level components
│   ├── utils/           # Data transformation helpers (dataHelpers.js)
│   ├── App.jsx          # Main routing and layout
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles and Tailwind imports
├── index.html           # HTML template
├── tailwind.config.js   # Custom theme configuration
└── vite.config.js       # Vite build configuration
```

---
*Note: This project is a frontend-only data visualization tool. It does not require a backend server or database connection as all data is processed locally from the bundled JSON source.*
