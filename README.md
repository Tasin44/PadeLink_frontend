# PadeLink Frontend

Welcome to the frontend repository for PadeLink (referred to as `nadiya-frontend` in `package.json`), a web application seemingly designed for finding, creating, and managing padel or tennis matches. 

## Tech Stack

- **Framework**: [React](https://reactjs.org/) (v18)
- **Routing**: [React Router](https://reactrouter.com/) (v6)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Build Tool**: [Vite](https://vitejs.dev/)

## Project Structure

The source code is organized primarily inside the `src` directory, with two main feature modules:

- **`src/auth/`**: Contains components handling user authentication and onboarding.
  - `Login.jsx`, `SignUp.jsx`
  - `ForgotPassword.jsx`, `ResetPassword.jsx`, `VerifyEmail.jsx`
  - `PlayerProfile.jsx`, `Location.jsx`

- **`src/dashboard/`**: Contains the core application features accessible after logging in.
  - `Dashboard.jsx`, `Sidebar.jsx`
  - `FindMatch.jsx`, `CreateMatch.jsx`
  - `MyBookings.jsx`, `MyStats.jsx`
  - `Inbox.jsx`, `Alerts.jsx`
  - `Profile.jsx`

## Getting Started

### Prerequisites

- Node.js (recommended LTS version)
- npm or yarn

### Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd PadeLink_frontend
   ```

2. Install the dependencies:
   ```bash
   npm install
   ```

### Development Server

Run the following command to start the Vite development server:
```bash
npm run dev
```

### Building for Production

To create a production build, run:
```bash
npm run build
```

To preview the production build locally:
```bash
npm run preview
```
