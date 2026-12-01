---
name: design-engineering-guide
description: Apply Apple-inspired design principles and technical standards to UI/UX work
argument-hint: "<task description>"
allowed-tools:
  - read
  - edit
  - grep
  - glob
  - exec
triggers:
  - user
  - model
---

# Design Engineering Guide for Portfolio Work

When working on UI/UX tasks for this portfolio, apply these principles and standards:

## Core Design Philosophy
- **Clarity over Complexity:** Every element must serve a purpose. Strip unnecessary chrome, borders, and filler copy.
- **Precision & Craft:** Use micro-interactions, perfect spatial harmony, high-contrast typography, and refined motion choreography.
- **Apple UI Aesthetics:** Apply soft depth cues, glassmorphism (`backdrop-filter`), precise border-radii with continuous curves, monochromatic foundation with subtle intent-driven accents.
- **Substance-First Content:** Show real engineering & design trade-offs, interactive live demos, metrics, and systems thinking rather than static screenshot galleries.

## Visual Language & Design Tokens

### Typography
- **Interface text:** Inter, SF Pro, or Geist
- **Code blocks:** JetBrains Mono or SF Mono
- **System specifications:** JetBrains Mono or SF Mono

### Color Palette (Dark/Light Mode)
- **Background:** Off-black (`#0a0a0c`) / Soft off-white (`#fbfbfd`)
- **Surface/Cards:** Translucent dark (`rgba(255, 255, 255, 0.05)`) / Translucent light (`rgba(0, 0, 0, 0.03)`)
- **Accent:** High-luminance precise accents (e.g., Apple blue `#2997ff` or vibrant amber) used exclusively for interactive states

### Depth & Materials
- Glassmorphism: `backdrop-filter: blur(20px)`
- Subtle borders: `border: 1px solid rgba(255,255,255,0.08)`
- Precise border-radii with continuous curves (corner-smoothing)

## Technical Implementation Standards

### Framework & Stack
- **Framework:** Next.js (App Router)
- **Styling:** Tailwind CSS v4
- **Animation:** Motion (Framer Motion)

### Performance Requirements
- Target 100/100 Lighthouse performance
- Sub-50ms interaction latency
- Zero layout shift (CLS = 0)

### Accessibility Standards
- Full keyboard navigation
- Screen reader ARIA roles
- High contrast ratio support

## Implementation Guidelines

### When Creating Components
1. Check existing components in `src/` for style consistency
2. Use the specified typography and color tokens
3. Apply glassmorphism effects with proper backdrop filters
4. Ensure dark/light mode compatibility
5. Add subtle micro-interactions for interactive states
6. Test for performance and accessibility before finalizing

### Component Structure
For new components, follow this pattern:
- Create `src/components/<ComponentName>/<ComponentName>.tsx`
- Create barrel export at `src/components/<ComponentName>/index.ts`
- Follow existing patterns from similar components in the codebase

### Example Styling Approach
```tsx
// Good: Uses design tokens and motion
const Card = () => (
  <div className="backdrop-blur-xl border border-white/10 rounded-2xl bg-white/5">
    {/* content */}
  </div>
)

// Avoid: Unnecessary chrome and borders
const BadCard = () => (
  <div className="border-2 border-gray-300 shadow-lg rounded-lg bg-white">
    {/* content */}
  </div>
)
```

## UI Task Checklist
When working on UI tasks, ensure:
- [ ] Remove unnecessary borders and chrome
- [ ] Apply glassmorphism effects with backdrop filters
- [ ] Ensure dark/light mode compatibility with proper tokens
- [ ] Add subtle micro-interactions for interactive states
- [ ] Verify accessibility (keyboard navigation, ARIA roles)
- [ ] Test performance (target 100/100 Lighthouse)
- [ ] Check contrast ratios meet accessibility standards
- [ ] Use precise border-radii and continuous curves

## Reference Frameworks
- **Nutlope/hallmark:** Clean boilerplate execution, rapid prototyping, minimal dependency footprint
- **Impeccable Style:** Strict typographic grids, spatial rhythm, intentional component isolation
- **Taste Skill:** Modern aesthetic standards, high-craft motion design, anti-generic web patterns

Apply these standards consistently across all portfolio work to maintain the Apple-inspired aesthetic and technical excellence.