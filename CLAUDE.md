# Claude Code Playground

This is a sandbox project for experimenting with Claude Code. Feel free to add, modify, or refactor anything.

## Key Commands

```bash
npm install     # Install dependencies
npm start       # Run the main entry point (src/index.js)
npm test        # Run tests
```

## Project Structure

- `src/` — Application source code
- `src/index.js` — Main entry point
- `src/utils.js` — Utility/helper functions
- `test/` — Test files (mirrors src/ structure)

## Coding Conventions

- **Language:** JavaScript (Node.js, CommonJS modules)
- **Style:** Use `const`/`let` (never `var`), arrow functions where appropriate, template literals for string interpolation
- **Naming:** camelCase for variables and functions, PascalCase for classes
- **Tests:** Place test files in `test/` with the pattern `*.test.js`. Use Node's built-in `assert` module
- **Error handling:** Throw descriptive errors; validate inputs at function boundaries
- **Comments:** Only where the logic isn't self-evident

## Guidelines

- Keep things simple — this is a playground, not production code
- Each function should do one thing well
- Write tests for new functionality
- Commit often with clear messages
