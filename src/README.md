# Knowledge Base Web Client

This is the web client workspace for the project.

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v20 or higher recommended) and [pnpm](https://pnpm.io/) installed.

### Setup and Installation

Install all the dependencies in the workspace:

```bash
pnpm install
```

### Running the Applications

#### Web Client

Start the development server for the web client application:

```bash
pnpm client dev
```

Once started, the development server will be accessible at:

- **Local url**: [http://localhost:3000](http://localhost:3000)

#### Desktop App

Start the Tauri desktop development application:

```bash
pnpm desktop tauri dev
```

## Workspace Project Structure

- `package.json` - Workspace configuration and main helper commands.
- `pnpm-workspace.yaml` - Definition of workspace projects.
- `client/` - The Next.js client web application codebase.
- `desktop/` - The Tauri desktop application codebase.
