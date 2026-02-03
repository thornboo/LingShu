---
title: "AI Code Review"
sidebar_label: "AI Code Review"
---

# AI Code Review

> Streaming Code Review Feature | Last Updated: 2026-02-01

---

## Overview

LingShu provides AI-powered streaming code review to help you identify code issues and provide improvement suggestions.

---

## Core Features

### Streaming Output

Review results are displayed in real-time streaming:

- No need to wait for full completion
- View results as they're generated
- Better user experience

### Multi-Model Support

Choose different AI models for review:

- Claude (Recommended)
- OpenAI
- Other supported models

### Diff-Aware

Targeted review based on Git diff:

- Only reviews changed code
- Understands code context
- Avoids reviewing irrelevant content

---

## Usage

### Initiating Code Review

1. Select files to review in the version control panel
2. Click the **AI Review** button
3. Select the review model (optional)
4. Wait for review results

### Review Scope

- **Single File Review**: Review a selected single file
- **Batch Review**: Review all staged files
- **Commit Review**: Review changes about to be committed

---

## Review Content

AI code review typically includes:

### Code Quality

- Code readability
- Naming conventions
- Code structure
- Duplicate code

### Potential Issues

- Bug risks
- Edge cases
- Exception handling
- Type safety

### Performance Suggestions

- Performance bottlenecks
- Optimization suggestions
- Resource usage

### Security Review

- Security vulnerabilities
- Sensitive information leaks
- Input validation

---

## Review Results

Review results are displayed in a structured format:

```markdown
## Code Review Results

### Issues Found

1. **Critical**: Potential SQL injection risk at line 42
2. **Warning**: Incomplete error handling at line 78

### Improvement Suggestions

1. Use parameterized queries instead of string concatenation
2. Add try-catch to handle exceptions

### Highlights

- Good code structure
- Clear variable naming
```

---

## Configuration Options

Configure in **Settings → AI Settings**:

- **Default Review Model**: Select the default AI model to use
- **Review Language**: Select the language for review results
- **Review Depth**: Quick review / Detailed review

---

## Best Practices

### When to Use

- Before committing code
- Before merging branches
- After code refactoring
- When learning a new project

### Improving Review Quality

- Provide clear commit messages
- Keep changes small and focused
- Use together with project CLAUDE.md

---

## Related Documentation

- [Git Version Control](./git-version-control)
- [Agent Collaboration](./agent-collaboration)

---

*This document describes LingShu's AI code review feature.*
