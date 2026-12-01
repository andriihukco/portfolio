# Git Rules & Branching Strategy 🚀

Welcome to our git workflow guide! These rules help us maintain a clean, collaborative codebase while shipping features smoothly. Think of this as your friendly media kit for version control — keeping everyone on the same page and our code healthy.

## Branch Philosophy 🌿

We believe in small, focused branches that tell a clear story. Each branch should have a single purpose and be mergeable at any time.

### Branch Naming Convention

```
<type>/<short-description>
```

**Types:**
- `feat/` — New features (e.g., `feat/user-authentication`)
- `fix/` — Bug fixes (e.g., `fix/login-crash`)
- `refactor/` — Code refactoring (e.g., `refactor/api-structure`)
- `docs/` — Documentation updates (e.g., `docs/readme-update`)
- `test/` — Test additions or changes (e.g., `test/add-user-tests`)
- `chore/` — Maintenance tasks (e.g., `chore/update-dependencies`)

**Keep it short and descriptive!** If you need more than a few words to describe your branch, it might be doing too much.

## Branch Lifecycle 🔄

### 1. Create Your Branch
```bash
git checkout -b feat/your-feature-name
```

### 2. Work & Commit
Make focused, atomic commits. Each commit should represent one logical change.

### 3. Test Locally
Never skip testing! Your future self (and teammates) will thank you.

### 4. Update & Merge
Keep your branch fresh with regular updates from main:
```bash
git fetch origin
git rebase origin/main
```

### 5. Create Pull Request
Open a PR with clear description of what you changed and why.

## Commit Messages ✍️

Great commit messages are like good documentation — they tell the story of your changes.

### Format
```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat` — New feature
- `fix` — Bug fix
- `docs` — Documentation changes
- `style` — Code style changes (formatting, etc.)
- `refactor` — Code refactoring
- `test` — Adding or updating tests
- `chore` — Maintenance tasks
- `perf` — Performance improvements

### Examples
```
feat(auth): add OAuth2 login support

Implements Google and GitHub OAuth providers. Users can now
link multiple accounts to their profile.

Closes #123
```

```
fix(api): resolve memory leak in data processing

The previous implementation retained references to processed
data, causing gradual memory growth. Now properly clearing
references after processing.

Fixes #456
```

### Pro Tips 💡
- Use the imperative mood ("add" not "added")
- Keep the subject line under 50 characters
- Explain "why" not just "what" in the body
- Reference relevant issues

## Testing Strategy 🧪

Testing isn't optional — it's part of the definition of done.

### Before Committing
- Run the test suite locally
- Check that all tests pass
- Verify your changes don't break existing functionality

### Test Coverage
- New features need new tests
- Bug fixes need regression tests
- Critical paths should have comprehensive coverage

### Running Tests
```bash
# Run all tests
npm test

# Run specific test file
npm test user-auth.test.js

# Run with coverage
npm test -- --coverage
```

## Code Review Process 👀

Pull requests are where we learn from each other and maintain code quality.

### Before Submitting
- Self-review your changes
- Ensure tests pass
- Update documentation if needed
- Check for console.logs and debug code

### During Review
- Be constructive and kind
- Focus on the code, not the person
- Ask questions to understand intent
- Suggest improvements, don't just point out problems

### After Review
- Address feedback promptly
- Update your PR with fixes
- Keep communication open

## Reverting Changes ↩️

Sometimes things don't go as planned. Here's how to handle it gracefully.

### Revert a Commit
```bash
# Revert a specific commit
git revert <commit-hash>

# Revert the last commit
git revert HEAD
```

### Reset a Branch (use with caution!)
```bash
# Soft reset (keep changes)
git reset --soft HEAD~1

# Hard reset (lose changes - be careful!)
git reset --hard HEAD~1
```

### Emergency Rollback
If something breaks in production:
1. Identify the problematic commit
2. Revert it on main branch
3. Push the revert immediately
4. Investigate and fix properly in a new branch

## Merging Strategy 🤝

We prefer **rebase** over **merge** to keep linear history:

```bash
# Update your branch with latest main
git fetch origin
git rebase origin/main

# Then merge to main (or create PR)
```

### When to Merge vs Rebase
- **Rebase**: Feature branches updating with main
- **Merge**: When you want to preserve branch history (rare)
- **Squash**: For very small, related commits (ask in PR)

## Common Commands Cheat Sheet 📋

```bash
# Branch management
git branch -a                              # List all branches
git checkout -b <branch>                   # Create and switch branch
git branch -d <branch>                     # Delete local branch
git push origin --delete <branch>          # Delete remote branch

# Commit management
git commit --amend                         # Modify last commit
git reset --soft HEAD~1                    # Undo commit, keep changes
git cherry-pick <commit-hash>              # Apply specific commit

# History & inspection
git log --oneline --graph                  # Pretty commit history
git diff main...HEAD                       # Show branch changes
git blame <file>                           # See who changed what

# Cleanup
git gc                                    # Clean up repository
git prune                                 # Remove unreachable objects
```

## Red Flags 🚨

Stop and ask for help if you encounter:
- Merge conflicts you can't resolve
- Test failures you don't understand
- Accidental commits to main
- Large refactors without tests
- Force push needs (usually avoidable)

## Best Practices Summary ⭐

✅ **DO:**
- Keep branches small and focused
- Write clear, descriptive commit messages
- Test before committing
- Update branches regularly with main
- Review your own PRs before submitting
- Delete merged branches

❌ **DON'T:**
- Commit directly to main (except hotfixes)
- Leave PRs open for weeks
- Include unrelated changes in one PR
- Push broken code
- Ignore test failures
- Force push without team consensus

## Emergency Contacts 🆘

If you're stuck or something goes wrong:
- Check this document first
- Ask in team chat
- Tag a senior developer for critical issues
- When in doubt, ask — we're here to help!

---

**Remember:** Git is a tool to help us collaborate effectively. These rules are guidelines, not laws. Use your judgment, communicate with your team, and ship great code! 🎉