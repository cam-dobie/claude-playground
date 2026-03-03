# Claude Code Playground

A simple Node.js project for experimenting with [Claude Code](https://docs.anthropic.com/en/docs/claude-code).

Use this repo to practice giving Claude Code instructions, try out different workflows, and explore what it can do.

## Getting Started

```bash
# Clone the repo
git clone https://github.com/cam-dobie/claude-playground.git
cd claude-playground

# Install dependencies
npm install

# Run the project
npm start

# Run tests
npm test
```

## Project Structure

```
claude-playground/
├── src/
│   ├── index.js        # Entry point
│   └── utils.js        # Utility functions
├── test/
│   └── utils.test.js   # Tests
├── CLAUDE.md            # Instructions for Claude Code
├── package.json
└── .gitignore
```

## Using with Claude Code

Open this project in Claude Code and try things like:

- "Add a new utility function that reverses a string"
- "Write tests for the existing functions"
- "Refactor the code to use ES modules"
- "Add a CLI interface"

The `CLAUDE.md` file tells Claude Code about the project conventions and how to work with it.
