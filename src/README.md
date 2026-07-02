# Knowledge Base Workspace

This is the application workspace for the project.

## Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v20 or higher recommended) and [pnpm](https://pnpm.io/) installed.

For mobile development, also install:

- [Expo Go](https://expo.dev/go) v57 on your Android or iOS device, or
- Android Studio with an Android emulator, or Xcode with an iOS simulator on macOS.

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

#### Mobile App

Start the Expo development server for the mobile application:

```bash
pnpm mobile start
```

Then choose one of the options from the Expo terminal output:

- Scan the QR code with Expo Go to run on a physical device.
- Press `a` to open the app in an Android emulator.
- Press `i` to open the app in an iOS simulator on macOS.
- Press `w` to open the app in a web browser.

You can also start a target directly:

```bash
pnpm mobile android
pnpm mobile ios
pnpm mobile web
```

## Workspace Project Structure

- `package.json` - Workspace configuration and main helper commands.
- `pnpm-workspace.yaml` - Definition of workspace projects.
- `client/` - The Next.js client web application codebase.
- `desktop/` - The Tauri desktop application codebase.
- `mobile/` - The Expo mobile application codebase.
