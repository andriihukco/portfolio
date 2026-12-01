# Design System & Guidelines

**Version:** 1.0  
**Last Updated:** 2026-08-23  
**Status:** Active

---

## Design Philosophy

Our design system prioritizes clarity, accessibility, and performance while maintaining visual sophistication. We believe in functional minimalism — every element serves a purpose, and beauty emerges from thoughtful execution rather than decoration.

### Core Principles

1. **Content First** - Design serves the content, never overshadows it
2. **Accessibility Native** - Built-in accessibility, not added as an afterthought
3. **Performance Aware** - Visual excellence never compromises speed
4. **Context Adaptive** - Design responds to user needs and device capabilities
5. **Consistent Scalability** - System grows coherently across features and teams

---

## Color System

### Theme Architecture

We implement a dual-theme system with light (white) and dark (dark grey) modes. Themes are CSS custom properties for seamless switching and easy customization.

```css
:root {
  /* Light Theme */
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  --card: 0 0% 100%;
  --card-foreground: 240 10% 3.9%;
  --popover: 0 0% 100%;
  --popover-foreground: 240 10% 3.9%;
  --primary: 240 5.9% 10%;
  --primary-foreground: 0 0% 98%;
  --secondary: 240 4.8% 95.9%;
  --secondary-foreground: 240 5.9% 10%;
  --muted: 240 4.8% 95.9%;
  --muted-foreground: 240 3.8% 46.1%;
  --accent: 240 4.8% 95.9%;
  --accent-foreground: 240 5.9% 10%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 0 0% 98%;
  --border: 240 5.9% 90%;
  --input: 240 5.9% 90%;
  --ring: 240 5.9% 10%;
  --radius: 0.5rem;
}

.dark {
  /* Dark Theme */
  --background: 240 10% 3.9%;
  --foreground: 0 0% 98%;
  --card: 240 10% 3.9%;
  --card-foreground: 0 0% 98%;
  --popover: 240 10% 3.9%;
  --popover-foreground: 0 0% 98%;
  --primary: 0 0% 98%;
  --primary-foreground: 240 5.9% 10%;
  --secondary: 240 3.7% 15.9%;
  --secondary-foreground: 0 0% 98%;
  --muted: 240 3.7% 15.9%;
  --muted-foreground: 240 5% 64.9%;
  --accent: 240 3.7% 15.9%;
  --accent-foreground: 0 0% 98%;
  --destructive: 0 62.8% 30.6%;
  --destructive-foreground: 0 0% 98%;
  --border: 240 3.7% 15.9%;
  --input: 240 3.7% 15.9%;
  --ring: 240 4.9% 83.9%;
}
```

### Semantic Color Usage

| Purpose | Light | Dark | Usage |
|---------|-------|------|-------|
| Primary Actions | `--primary` | `--primary` | Main CTAs, important buttons |
| Secondary Actions | `--secondary` | `--secondary` | Alternative actions, less emphasis |
| Destructive Actions | `--destructive` | `--destructive` | Delete, remove, dangerous operations |
| Information | Blue tint | Blue tint | Info messages, neutral feedback |
| Success | Green tint | Green tint | Success states, completion |
| Warning | Amber tint | Amber tint | Warnings, caution needed |
| Category Pills | Custom hex | Custom hex | Per-category configurable colors |

### Category Color System

Categories use configurable hex colors stored in the database, automatically adjusted for theme compliance:

```typescript
const getCategoryColor = (hex: string, isDark: boolean) => {
  // Automatically adjust lightness for dark mode
  if (isDark) {
    return adjustBrightness(hex, 20); // Lighten for dark backgrounds
  }
  return hex;
};
```

---

## Typography

### Type Scale

We use a modular scale with consistent ratio (1.25) for harmonious sizing:

| Name | Size | Line Height | Weight | Usage |
|------|------|-------------|--------|-------|
| Display | 4.5rem | 1.1 | 600 | Hero headings, major announcements |
| H1 | 3rem | 1.2 | 600 | Page titles |
| H2 | 2.25rem | 1.3 | 600 | Section headings |
| H3 | 1.75rem | 1.4 | 600 | Subsection headings |
| H4 | 1.5rem | 1.5 | 600 | Card titles |
| Body Large | 1.125rem | 1.6 | 400 | Lead paragraphs, emphasized text |
| Body | 1rem | 1.6 | 400 | Body text, standard content |
| Body Small | 0.875rem | 1.5 | 400 | Captions, metadata |
| Label | 0.875rem | 1.4 | 500 | Form labels, UI elements |
| Caption | 0.75rem | 1.4 | 400 | Helper text, disclaimers |

### Font Stack

System fonts for maximum performance and native feel:

```css
font-family: 
  -apple-system, 
  BlinkMacSystemFont, 
  "Segoe UI", 
  Roboto, 
  "Helvetica Neue", 
  Arial, 
  sans-serif;
```

### Typography Best Practices

- **Line Length**: 60-75 characters for optimal readability
- **Paragraph Spacing**: 1.5x font size between paragraphs
- **Heading Hierarchy**: Never skip levels (H1 → H3, not H1 → H4)
- **Emphasis**: Use bold for emphasis, italics sparingly
- **Text Alignment**: Left-aligned for body text, centered only for short headings

---

## Spacing & Layout

### Spacing Scale

8px base unit with consistent multiples:

| Token | Value | Usage |
|-------|-------|-------|
| `space-0` | 0 | Reset, tight grouping |
| `space-1` | 4px | Icon spacing, tight elements |
| `space-2` | 8px | Small gaps, related items |
| `space-3` | 12px | Default spacing, compact layouts |
| `space-4` | 16px | Standard spacing, comfortable layouts |
| `space-6` | 24px | Section spacing, grouped content |
| `space-8` | 32px | Major sections, distinct areas |
| `space-12` | 48px | Page sections, content blocks |
| `space-16` | 64px | Major page divisions |
| `space-24` | 96px | Hero sections, full-page spacing |

### Layout Grid

Responsive grid system using CSS Grid:

```css
.container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--space-4);
}

.grid {
  display: grid;
  gap: var(--space-6);
  grid-template-columns: repeat(12, 1fr);
}

/* Responsive breakpoints */
@media (max-width: 768px) {
  .grid {
    grid-template-columns: repeat(4, 1fr);
    gap: var(--space-4);
  }
}
```

### Content Width Guidelines

| Content Type | Max Width | Rationale |
|--------------|------------|-----------|
| Body Text | 65ch (approx 600px) | Optimal reading length |
| Navigation | 100% | Full width for accessibility |
| Cards | 400px | Balanced for mixed content |
| Dashboard | 1280px | Standard dashboard width |
| Full Bleed | 100% | Hero sections, immersive content |

---

## Component Design

### Card System

All cards use shadcn/ui Card component with consistent variants:

```typescript
interface CardProps {
  variant?: 'default' | 'article' | 'external-post' | 'trending';
  interactive?: boolean;
  featured?: boolean;
}
```

**Card Anatomy:**
1. **Container** - Rounded corners, subtle border
2. **Media** - Top image or embed (when present)
3. **Content** - Title, excerpt, metadata
4. **Actions** - Category badge, source indicator
5. **Footer** - Timestamp, view count (optional)

**Card States:**
- **Default** - Standard presentation
- **Hover** - Subtle elevation, border highlight
- **Featured** - Slightly larger, prominent border
- **Loading** - Skeleton placeholder

### Button System

shadcn/ui Button with semantic variants:

| Variant | Use Case | Visual |
|---------|----------|--------|
| `default` | Primary actions | Solid primary color |
| `secondary` | Secondary actions | Outlined, subtle |
| `ghost` | Tertiary actions | No background, hover effect |
| `destructive` | Dangerous actions | Red/warning color |
| `outline` | Alternative primary | Outlined primary |
| `link` | Text-only actions | Text link styling |

**Button Sizes:**
- `default` - 40px height, standard padding
- `sm` - 32px height, compact
- `lg` - 48px height, prominent
- `icon` - Square, icon-only

### Form Elements

All form components use shadcn/ui primitives:

**Input Fields:**
- 40px height for standard inputs
- Clear focus states with ring indicator
- Error states with red border and helper text
- Disabled states with reduced opacity

**Select/Dropdown:**
- shadcn Select component
- Clear visual hierarchy
- Keyboard navigation support

**Textarea:**
- Minimum 120px height
- Auto-expand capability
- Character count when limited

---

## Accessibility Standards (WCAG 2.2 AA)

### Color Contrast

- **Text**: Minimum 4.5:1 contrast ratio
- **Large Text**: Minimum 3:1 contrast ratio
- **UI Components**: Minimum 3:1 contrast ratio
- **Focus Indicators**: Clear, visible focus states

### Keyboard Navigation

- **Tab Order**: Logical, predictable navigation
- **Focus Traps**: Modals and dropdowns trap focus appropriately
- **Shortcuts**: Common keyboard shortcuts documented
- **Skip Links**: "Skip to main content" link available

### Screen Reader Support

- **Semantic HTML**: Proper heading structure, landmarks
- **ARIA Labels**: Descriptive labels for interactive elements
- **Live Regions**: Dynamic content announcements
- **Error Messages**: Associated with form fields

### Motion & Animation

- **Reduced Motion**: Respects `prefers-reduced-motion`
- **No Flashing**: Avoid content that flashes >3 times per second
- **Pause Controls**: Auto-playing content has pause controls
- **Duration**: Animations under 200ms don't need controls

### Image Accessibility

- **Alt Text**: All images have descriptive alt text
- **Decorative Images**: Marked with empty alt attribute
- **Complex Images**: Long descriptions when needed
- **SVG Icons**: Properly labeled and hidden from screen readers

---

## Responsive Design

### Breakpoint System

| Breakpoint | Min Width | Max Width | Devices |
|------------|------------|------------|---------|
| `mobile` | 0 | 639px | Phones |
| `tablet` | 640px | 1023px | Tablets, small laptops |
| `desktop` | 1024px | 1279px | Desktops |
| `wide` | 1280px | ∞ | Large screens |

### Mobile-First Approach

All designs start mobile-first, then enhance for larger screens:

```css
/* Mobile first (default) */
.component {
  padding: var(--space-4);
  font-size: 1rem;
}

/* Tablet and up */
@media (min-width: 640px) {
  .component {
    padding: var(--space-6);
    font-size: 1.125rem;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .component {
    padding: var(--space-8);
  }
}
```

### Touch Targets

- **Minimum Size**: 44x44px for interactive elements
- **Spacing**: 8px minimum between touch targets
- **Feedback**: Visual feedback on touch

---

## Iconography

### Icon System

We use Lucide React icons (shadcn/ui standard) for consistency:

```typescript
import { IconName } from 'lucide-react';

// Consistent sizing
const iconSizes = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 32,
  xl: 48,
};
```

### Icon Guidelines

- **Consistent Style**: All icons use same stroke width (2px)
- **Semantic Names**: Use descriptive icon names
- **Context Appropriate**: Icons match their action/meaning
- **Reduced Motion**: Icons don't animate excessively

### Custom Icons

When custom icons are needed:
- SVG format for scalability
- Follow Lucide stroke style
- Include in sprite system
- Provide fallback for older browsers

---

## Data Visualization

### Chart System

Using Recharts with shadcn/ui theming:

**Chart Types:**
- **Line Charts** - Trends over time
- **Bar Charts** - Comparisons, categories
- **Area Charts** - Volume, cumulative data
- **Pie Charts** - Proportions (use sparingly)

**Chart Accessibility:**
- Data tables as fallback
- Keyboard navigation support
- Screen reader descriptions
- Color + pattern differentiation

**Color Palette:**
- Sequential colors for ordered data
- Diverging colors for deviations
- Categorical colors for distinct groups
- Avoid red/green for data differentiation

---

## Animation & Motion

### Motion Principles

- **Purposeful**: Animation communicates meaning
- **Subtle**: Never distract from content
- **Performant**: 60fps, GPU-accelerated
- **Respectful**: Honors user preferences

### Standard Animations

| Animation | Duration | Easing | Use Case |
|-----------|----------|--------|----------|
| Fade In | 200ms | ease-out | Page loads, content appears |
| Slide Up | 300ms | ease-out | Bottom sheets, modals |
| Scale | 150ms | ease-out | Button presses, micro-interactions |
| Spinner | 1s | linear | Loading states |

### Micro-interactions

- **Button Press**: Scale down (0.98)
- **Hover**: Subtle elevation, border highlight
- **Focus**: Ring indicator, clear state
- **Loading**: Skeleton screens, not spinners when possible

---

## Customization System

### Theme Customization

Easy customization through CSS variables:

```css
/* Custom brand color */
:root {
  --primary: 220 90% 56%; /* Your brand color */
  --primary-foreground: 0 0% 98%;
}

/* Custom radius */
:root {
  --radius: 0.75rem; /* More rounded */
}
```

### Component Variants

shadcn/ui components support easy variant extension:

```typescript
// Extend button variants
const buttonVariants = cva(baseStyles, {
  variants: {
    variant: {
      primary: "...",
      // Add custom variant
      brand: "bg-brand text-brand-foreground hover:bg-brand/90",
    },
  },
});
```

### Spacing Customization

Override spacing scale for tighter/looser layouts:

```css
:root {
  --space-1: 2px; /* Tighter spacing */
  --space-2: 4px;
  /* ... */
}
```

---

## Performance Guidelines

### Visual Performance

- **Critical CSS**: Inline critical path CSS
- **Font Loading**: Use font-display: swap
- **Image Optimization**: WebP with fallbacks, lazy loading
- **Animation Performance**: Transform and opacity only

### Loading States

- **Skeleton Screens**: shadcn/ui Skeleton component
- **Progressive Loading**: Load content progressively
- **Placeholder Colors**: Match final content colors
- **Error States**: Graceful degradation

---

## Brand Voice in UI

### Tone Guidelines

- **Clear and Direct**: Say what you mean
- **Action-Oriented**: Focus on what users can do
- **Consistent**: Same terminology throughout
- **Inclusive**: Avoid jargon, explain when necessary

### Microcopy Standards

**Buttons:**
- Use verbs ("Save" not "Save Changes")
- Be specific ("Delete Account" not "Delete")
- Keep short (1-3 words)

**Error Messages:**
- Explain what happened
- Suggest how to fix
- Avoid technical jargon

**Success Messages:**
- Confirm the action
- Next steps (if applicable)
- Celebrate appropriately

---

## Design Tokens Reference

### Complete Token Set

```css
:root {
  /* Colors */
  --background: 0 0% 100%;
  --foreground: 240 10% 3.9%;
  --card: 0 0% 100%;
  --card-foreground: 240 10% 3.9%;
  --popover: 0 0% 100%;
  --popover-foreground: 240 10% 3.9%;
  --primary: 240 5.9% 10%;
  --primary-foreground: 0 0% 98%;
  --secondary: 240 4.8% 95.9%;
  --secondary-foreground: 240 5.9% 10%;
  --muted: 240 4.8% 95.9%;
  --muted-foreground: 240 3.8% 46.1%;
  --accent: 240 4.8% 95.9%;
  --accent-foreground: 240 5.9% 10%;
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 0 0% 98%;
  --border: 240 5.9% 90%;
  --input: 240 5.9% 90%;
  --ring: 240 5.9% 10%;
  
  /* Spacing */
  --space-0: 0;
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;
  --space-16: 64px;
  --space-24: 96px;
  
  /* Typography */
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  
  /* Border Radius */
  --radius: 0.5rem;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}
```

---

## Implementation Guidelines

### Component Structure

Follow this structure for all components:

```typescript
// 1. Imports
import { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

// 2. Types
interface MyComponentProps extends ComponentProps<'div'> {
  variant?: 'default' | 'custom';
  // ... other props
}

// 3. Component
export function MyComponent({ 
  className, 
  variant = 'default',
  ...props 
}: MyComponentProps) {
  return (
    <div 
      className={cn(
        'base-styles',
        variant === 'default' && 'default-styles',
        variant === 'custom' && 'custom-styles',
        className
      )}
      {...props}
    >
      {/* Component content */}
    </div>
  );
}
```

### File Organization

```
components/
  ui/              # shadcn/ui components
  feed/            # Feed-specific components
  reader/          # Article reader components
  admin/           # Admin dashboard components
  shared/          # Shared/reusable components
```

### Styling Approach

- **Tailwind CSS**: Utility-first for layout and spacing
- **CSS Variables**: For theming and design tokens
- **shadcn/ui**: Component primitives
- **Minimal Custom CSS**: Only when absolutely necessary

---

## Testing & QA

### Design Checklist

Before marking any feature complete:

- [ ] Color contrast meets WCAG AA standards
- [ ] Keyboard navigation works throughout
- [ ] Screen reader testing completed
- [ ] Responsive design tested on all breakpoints
- [ ] Loading states implemented
- [ ] Error states implemented
- [ ] Dark mode tested
- [ ] Motion respects reduced motion preference
- [ ] Touch targets meet minimum size
- [ ] Alt text on all images

### Accessibility Testing Tools

- Automated: axe DevTools, Lighthouse
- Keyboard: Full keyboard navigation
- Screen Reader: NVDA (Windows), VoiceOver (Mac)
- Color Contrast: WebAIM Contrast Checker
- Real Users: Include people with disabilities in testing

---

## Future Considerations

### Scalability

This design system is built to scale:

- **Component Library**: Easy to extract to separate package
- **Design Tokens**: Can be shared across platforms
- **Documentation**: Self-documenting through code
- **Testing**: Automated accessibility testing

### Evolution Plan

- **Regular Reviews**: Quarterly design system reviews
- **User Feedback**: Continuous user testing
- **Technology Updates**: Stay current with web standards
- **Pattern Library**: Document successful patterns

---

## Resources

### Internal Documentation

- [PRD](./PRD.md) - Product Requirements Document
- [SPEC](./SPEC.md) - Technical Specification
- [PLAN](./PLAN.md) - Implementation Plan
- [GIT](./GIT.md) - Git Workflow

### External References

- WCAG 2.2 Guidelines
- shadcn/ui Documentation
- Tailwind CSS Documentation
- Lucide Icons
- Recharts Documentation

---

**Design System Version:** 1.0  
**Last Review:** 2026-08-23  
**Next Review:** 2026-11-23