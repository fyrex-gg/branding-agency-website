# Claude Code Workflows - Branding Agency Website

This directory contains Claude Code workflows and commands for automated code review, security scanning, and design validation.

## Available Commands

### `/code-review`
Performs a comprehensive code review focusing on:
- Code quality and completeness
- Style guide adherence
- Potential bugs and issues
- Best practices

**Usage:** Type `/code-review` in Claude Code

### `/security-review`
Scans code for security vulnerabilities including:
- Exposed secrets and credentials
- SQL injection risks
- XSS vulnerabilities
- OWASP Top 10 compliance
- Authentication/authorization issues

**Usage:** Type `/security-review` in Claude Code

### `/design-review`
Reviews front-end changes for:
- UI/UX consistency
- Accessibility compliance
- Design principles adherence
- Visual regression
- Responsive design

**Usage:** Type `/design-review` in Claude Code

## Context Files

### `context/design-principles.md`
Contains the design principles and standards for the project.

### `context/style-guide.md`
Comprehensive style guide for HTML, CSS, and JavaScript.

## GitHub Actions

### Code Review Workflow
- **File:** `.github/workflows/claude-code-review.yml`
- **Trigger:** Pull requests to main branch
- **Action:** Automatically reviews code changes

### Security Review Workflow
- **File:** `.github/workflows/security-review.yml`
- **Trigger:** Pull requests and pushes
- **Action:** Scans for security vulnerabilities

## Setup Requirements

1. **Playwright MCP** - Already configured in `.mcp.json`
2. **GitHub Actions** - Workflows require ANTHROPIC_API_KEY secret
3. **Git Repository** - For change tracking

## How It Works

Each slash command:
1. Analyzes current Git changes
2. Applies specific review criteria
3. Generates detailed feedback
4. Provides actionable recommendations

## Customization

You can customize the workflows by editing:
- `.claude/commands/*.md` - Modify review prompts
- `.claude/context/*.md` - Update guidelines
- `.github/workflows/*.yml` - Adjust automation triggers

## Credits

These workflows are based on [OneRedOak/claude-code-workflows](https://github.com/OneRedOak/claude-code-workflows).
Adapted for the Exacta Branding Agency website project.
