# Claude Code Workflows - Complete Setup Guide

## 📋 Overview

This project now includes **AI-powered automated workflows** from [OneRedOak/claude-code-workflows](https://github.com/OneRedOak/claude-code-workflows) for comprehensive code quality, security, and design validation.

## 🎯 Available Workflows

### 1. Code Review (`/code-review`)
**Purpose:** Automated code quality analysis focusing on pragmatic best practices.

**What it checks:**
- ✅ Syntax errors and completeness
- ✅ Style guide adherence
- ✅ Code quality and maintainability
- ✅ Potential bugs and edge cases
- ✅ Best practices compliance

**How to use:**
1. Make code changes in your branch
2. Open Claude Code
3. Type `/code-review`
4. Review the detailed feedback

---

### 2. Security Review (`/security-review`)
**Purpose:** Identify security vulnerabilities and exposed secrets.

**What it scans:**
- 🔒 Exposed API keys, tokens, credentials
- 🔒 SQL injection vulnerabilities
- 🔒 XSS (Cross-Site Scripting) risks
- 🔒 Authentication/authorization flaws
- 🔒 OWASP Top 10 compliance
- 🔒 Insecure dependencies
- 🔒 Path traversal vulnerabilities

**How to use:**
1. Commit your changes
2. Type `/security-review` in Claude Code
3. Address flagged security issues

---

### 3. Design Review (`/design-review`)
**Purpose:** Validate front-end changes against design principles and accessibility standards.

**What it validates:**
- 🎨 UI/UX consistency
- 🎨 Accessibility (WCAG 2.1 compliance)
- 🎨 Design principles adherence
- 🎨 Responsive design
- 🎨 Visual hierarchy
- 🎨 Color contrast ratios

**How to use:**
1. Make front-end changes (HTML/CSS/JS)
2. Type `/design-review`
3. Uses Playwright MCP to visually verify changes

---

## 📁 Directory Structure

\`\`\`
branding-agency-website/
├── .claude/
│   ├── commands/              # Slash commands
│   │   ├── code-review.md
│   │   ├── security-review.md
│   │   └── design-review.md
│   ├── context/               # Reference documents
│   │   ├── design-principles.md
│   │   └── style-guide.md
│   └── README.md              # Workflow documentation
├── .github/
│   └── workflows/             # GitHub Actions
│       ├── claude-code-review.yml
│       ├── security-review.yml
│       └── playwright.yml
├── .mcp.json                  # Playwright MCP config
├── css/
│   └── style.css
├── js/
│   └── script.js
├── index.html
└── WORKFLOWS.md               # This file
\`\`\`

---

## 🚀 GitHub Actions Integration

### Automatic Code Review
**File:** `.github/workflows/claude-code-review.yml`
- **Trigger:** Pull requests to main branch
- **Action:** Automatically reviews all code changes
- **Output:** Posts review comments on the PR

### Automatic Security Scan
**File:** `.github/workflows/security-review.yml`
- **Trigger:** All pushes and pull requests
- **Action:** Scans for security vulnerabilities
- **Output:** Fails build if critical issues found

### Setup GitHub Actions

1. **Add API Key Secret:**
   \`\`\`bash
   # Go to: Settings > Secrets and variables > Actions
   # Create new secret: ANTHROPIC_API_KEY
   # Value: Your Claude API key
   \`\`\`

2. **Enable GitHub Actions:**
   - Go to repository Settings > Actions > General
   - Enable "Allow all actions and reusable workflows"

3. **Push workflows:**
   \`\`\`bash
   git add .github/workflows/
   git commit -m "Add Claude Code workflows"
   git push
   \`\`\`

---

## 🛠️ Local Setup

### Prerequisites
✅ Claude Code installed
✅ Git repository initialized
✅ Playwright MCP configured (already done - see `.mcp.json`)

### Using Slash Commands

1. **Make changes to your code**
2. **Open Claude Code** in your project
3. **Type one of:**
   - `/code-review` - Review code quality
   - `/security-review` - Scan for vulnerabilities
   - `/design-review` - Validate design

---

## 📖 Context Files

### Design Principles
**Location:** `.claude/context/design-principles.md`

Defines the visual and UX standards including:
- Typography hierarchy
- Color palette and contrast requirements
- Component patterns
- Accessibility standards
- Animation guidelines

### Style Guide
**Location:** `.claude/context/style-guide.md`

Technical coding standards including:
- HTML/CSS/JavaScript conventions
- File organization
- Naming conventions
- Best practices

---

## 🎓 How It Works

### Slash Command Flow:
1. **Command triggered** (`/code-review`, `/security-review`, etc.)
2. **Git analysis** - Reads uncommitted and committed changes
3. **Context loading** - Loads relevant style guides and principles
4. **AI Analysis** - Claude evaluates changes against criteria
5. **Report generation** - Detailed, actionable feedback provided

### GitHub Actions Flow:
1. **PR created** or code pushed
2. **Workflow triggers** automatically
3. **Claude analyzes** all changes
4. **Results posted** as PR comments or build status
5. **Team reviews** feedback before merging

---

## 🔧 Customization

### Modify Review Criteria
Edit the command files to change what gets reviewed:
\`\`\`bash
.claude/commands/code-review.md        # Code review rules
.claude/commands/security-review.md    # Security scan rules
.claude/commands/design-review.md      # Design validation rules
\`\`\`

### Update Design Standards
\`\`\`bash
.claude/context/design-principles.md   # Visual/UX standards
.claude/context/style-guide.md         # Code style rules
\`\`\`

### Adjust GitHub Actions
\`\`\`bash
.github/workflows/claude-code-review.yml
.github/workflows/security-review.yml
\`\`\`

---

## 📊 Example Outputs

### Code Review Output:
\`\`\`
✅ APPROVED with suggestions

Issues Found:
1. Missing error handling in contactForm.addEventListener (line 76)
2. Prefer const over let for themeToggle (line 2)
3. Consider extracting magic number 70 to constant (line 63)

Strengths:
- Excellent use of semantic HTML
- Proper Bulgarian translations
- Good accessibility with ARIA labels
\`\`\`

### Security Review Output:
\`\`\`
⚠️  2 MEDIUM severity issues found

1. [MEDIUM] Potential XSS vulnerability
   File: js/script.js:88
   Issue: User input not sanitized before display
   Fix: Use textContent instead of innerHTML

2. [LOW] No CSP headers defined
   Recommendation: Add Content Security Policy
\`\`\`

### Design Review Output:
\`\`\`
🎨 Design validation complete

✅ Passes accessibility checks (WCAG 2.1 AA)
✅ Responsive design verified (mobile, tablet, desktop)
⚠️  Color contrast 3.8:1 on .hero-subtitle (minimum 4.5:1)
✅ Typography hierarchy maintained
\`\`\`

---

## 🤝 Contributing

When contributing to this project:

1. **Run code review** before committing
2. **Fix security issues** flagged by security-review
3. **Validate design** changes with design-review
4. **Create PR** - GitHub Actions will auto-review
5. **Address feedback** before requesting merge

---

## 📚 Additional Resources

- [Claude Code Workflows GitHub](https://github.com/OneRedOak/claude-code-workflows)
- [Patrick Ellis YouTube Channel](https://youtube.com/@patrickellis) - Workflow tutorials
- [Playwright MCP Documentation](https://github.com/microsoft/playwright-mcp)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

## 🐛 Troubleshooting

### Slash commands not working?
- Ensure `.claude/commands/*.md` files exist
- Restart Claude Code
- Check file permissions

### GitHub Actions failing?
- Verify `ANTHROPIC_API_KEY` secret is set
- Check workflow file syntax
- Review GitHub Actions logs

### Playwright not working for design review?
- Verify `.mcp.json` configuration
- Install Playwright: `npx playwright install`
- Check browser compatibility

---

## 📝 License

Workflows sourced from OneRedOak/claude-code-workflows (MIT License)
Adapted for Exacta Branding Agency Website project

---

**Last Updated:** October 2025
**Version:** 1.0.0
