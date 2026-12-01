# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Remotion is a framework for creating videos programmatically using React. It's a monorepo with 100+ packages in the `packages/` directory.

## Package Naming Convention

- Package name: `@arckhe-remotion/[folder-name]`
- Exception: `packages/core` → package name is `remotion`
- Exception: `packages/create-video` → package name is `create-video`

## Common Commands

```bash
# Install dependencies (requires Bun v1.3.3+)
bun install

# Build all packages
bun run build

# Build a specific package
turbo run make --filter='@arckhe-remotion/shapes'
turbo run make --filter='remotion'  # for core package

# Watch mode (rebuild on changes)
bun run watch

# Run tests
bun run test                        # all tests
bun test src                        # tests in current package

# Lint and format check (run before committing)
bun run stylecheck

# Format code in a package
bunx prettier --experimental-cli src --write

# Clean build artifacts
bun run clean
bun run cleanall                    # also removes node_modules
```

## Testing Your Changes

```bash
# Start the Testbed (Remotion Studio)
cd packages/example && bun run dev

# Render a test video
cd packages/example && bunx remotion render

# Test the Player component
cd packages/player-example && bun run dev

# Run documentation locally
cd packages/docs && bun run start

# Test CLI commands
cd packages/example && bunx remotion compositions
```

## Architecture

### Core Packages
- `remotion` (packages/core) - Core React components and hooks for video composition
- `@arckhe-remotion/renderer` - Node.js/Bun rendering engine, uses platform-specific compositor binaries
- `@arckhe-remotion/cli` - CLI tool (`npx remotion`)
- `@arckhe-remotion/player` - React component for embedding Remotion previews
- `@arckhe-remotion/studio` + `@arckhe-remotion/studio-server` - Development environment UI and backend
- `@arckhe-remotion/bundler` - Webpack bundler integration

### Cloud Rendering
- `@arckhe-remotion/lambda` - AWS Lambda rendering
- `@arckhe-remotion/cloudrun` - Google Cloud Run rendering
- `@arckhe-remotion/serverless` - Shared serverless abstractions

### Media Processing
- `@arckhe-remotion/media-parser` - Media file parsing
- `@arckhe-remotion/webcodecs` - WebCodecs integration
- `@arckhe-remotion/compositor` - Rust-based compositor (FFmpeg bindings)
- Platform-specific binaries: `compositor-darwin-arm64`, `compositor-linux-x64-gnu`, etc.

### Utilities
- `@arckhe-remotion/animation-utils` - Animation helpers
- `@arckhe-remotion/shapes` - SVG shapes
- `@arckhe-remotion/paths` - SVG path utilities
- `@arckhe-remotion/media-utils` - Audio/video utilities
- `@arckhe-remotion/captions` - Caption/subtitle support

### Integrations
- `@arckhe-remotion/three` - React Three Fiber integration
- `@arckhe-remotion/lottie` - Lottie animation support
- `@arckhe-remotion/gif` - GIF support
- `@arckhe-remotion/skia` - Skia graphics
- `@arckhe-remotion/rive` - Rive animation

## Versioning

Current version is in `packages/core/src/version.ts`. Increment patch version for new releases.

## Commit and PR Conventions

- Commit format: `` `[package-name]`: [message] `` (e.g., `` `@arckhe-remotion/shapes`: Add heart shape ``)
- PR title format: Same as commit format

## Documentation

- Location: `packages/docs/docs/`
- Sidebar config: `packages/docs/sidebars.ts`
- After adding a new page: run `cd packages/docs && bun render-cards.ts` to generate preview images
- Use `<Demo type="[name]" />` for interactive demos (implement in `packages/docs/components/demos/index.tsx`)

## Code Standards

- Language: TypeScript or Rust
- Use `camelCase` for variables
- Include units in numeric parameter names: `durationInFrames`, `timeoutInMilliseconds`
- Forward-compatibility: Use objects for API input/output to allow future expansion
- Font Awesome v5.15.4 for icons in Remotion Studio

## Rust Development (Optional)

The Rust code in `packages/compositor` is in maintenance mode. For new development:

```bash
# Install Rust
curl https://sh.rustup.rs -sSf | sh

# Build for your platform
cd packages/compositor && bun build.ts --debug
```
