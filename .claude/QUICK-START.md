# Claude Code Workflows - Quick Start Guide

## 🚀 Quick Commands

### Code Review
```
/code-review
```
Reviews code quality, style, and potential bugs.

### Security Scan
```
/security-review
```
Scans for vulnerabilities and exposed secrets.

### Design Validation
```
/design-review
```
Validates UI/UX and accessibility (requires Playwright MCP).

---

## 📂 Files Created

### Slash Commands
- `.claude/commands/code-review.md` - Code quality review
- `.claude/commands/security-review.md` - Security vulnerability scan
- `.claude/commands/design-review.md` - Design & accessibility validation

### Context Files
- `.claude/context/design-principles.md` - Design standards
- `.claude/context/style-guide.md` - Coding style guide

### GitHub Actions
- `.github/workflows/claude-code-review.yml` - Auto code review on PRs
- `.github/workflows/security-review.yml` - Auto security scan on push

---

## ⚙️ GitHub Actions Setup

### 1. Add Secret
Go to: **Settings** → **Secrets and variables** → **Actions**

Create secret:
- **Name:** `ANTHROPIC_API_KEY`
- **Value:** Your Anthropic API key from https://console.anthropic.com/

### 2. Enable Workflows
- Push your `.github/workflows/` files
- GitHub Actions will auto-trigger on PRs

---

## 🎯 Typical Workflow

### Local Development
1. Make changes to code
2. Run `/code-review` in Claude Code
3. Fix any issues identified
4. Run `/security-review` for security check
5. If front-end changes: `/design-review`
6. Commit and push

### Pull Request
1. Create PR
2. GitHub Actions auto-runs code & security review
3. Address any flagged issues
4. Get team approval
5. Merge!

---

## 🛠️ Customization

### Modify Review Criteria
Edit these files to customize what gets checked:
- `.claude/commands/code-review.md`
- `.claude/commands/security-review.md`
- `.claude/commands/design-review.md`

### Update Standards
- `.claude/context/design-principles.md` - Visual/UX rules
- `.claude/context/style-guide.md` - Code style rules

---

## 📖 Example Usage

### Before Committing
```bash
# Open Claude Code in your project
# Type: /code-review

# Review output
# Fix issues
# Commit changes
git add .
git commit -m "Fix code review issues"
```

### Security Check
```bash
# Type: /security-review

# If vulnerabilities found:
# 1. Review each issue
# 2. Apply recommended fixes
# 3. Re-run scan to verify
```

### Design Validation
```bash
# After CSS/HTML changes
# Type: /design-review

# Claude uses Playwright to:
# - Take screenshots
# - Check accessibility
# - Validate design consistency
```

---

## 🐛 Troubleshooting

### Commands not showing?
- Restart Claude Code
- Check `.claude/commands/` folder exists
- Verify file permissions

### GitHub Actions not running?
- Check `CLAUDE_CODE_OAUTH_TOKEN` secret is set
- Verify workflows are in `.github/workflows/`
- Check GitHub Actions are enabled in repo settings

### Playwright errors?
- Run: `npx playwright install`
- Verify `.mcp.json` exists
- Check browser compatibility

---

## 📚 Full Documentation

See `WORKFLOWS.md` for complete documentation.
See `.claude/README.md` for workflow details.

---

**Source:** [OneRedOak/claude-code-workflows](https://github.com/OneRedOak/claude-code-workflows)
