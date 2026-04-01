# Joinnus Design System Guide

## 🎨 Color System

### Usage Guidelines

#### Primary Brand Color - Neon Green (#17C3A5)
**Use for:**
- Primary CTAs and action buttons
- Links and interactive elements
- Success states and confirmations
- Accent highlights
- Brand identification

**Don't use for:**
- Long text blocks (readability)
- Error messages
- Backgrounds without proper contrast

#### Background Colors
```css
/* Main Background */
--brand-dark-black: #0B0B0F;
/* Use: Page backgrounds, main container */

/* Surface Level 1 */
--brand-dark-gray: #14141A;
/* Use: Input backgrounds, secondary surfaces */

/* Surface Level 2 */
--brand-card-bg: #1A1A22;
/* Use: Cards, modals, elevated content */
```

#### Text Hierarchy
```css
/* Primary Text */
--brand-text-primary: #FFFFFF;
/* Use: Headings, important content, high emphasis */

/* Secondary Text */
--brand-text-secondary: #A0A0B0;
/* Use: Labels, descriptions, medium emphasis */
```

---

## 📐 Layout & Spacing

### Container Max-Width
- **Standard content**: `1280px` (max-w-7xl)
- **Detail pages**: `1024px` (max-w-5xl)
- **Narrow content**: `640px` (max-w-2xl)

### Spacing Scale (Tailwind)
```
1 unit = 4px
gap-2  = 8px   → Tight grouping
gap-3  = 12px  → Related elements
gap-4  = 16px  → Standard spacing
gap-6  = 24px  → Section spacing
gap-8  = 32px  → Major sections
gap-12 = 48px  → Page sections
```

### Padding Guidelines
- **Cards**: `p-6` (24px)
- **Buttons**: `px-4 py-2` (16px horizontal, 8px vertical)
- **Inputs**: `px-4 py-3` (16px horizontal, 12px vertical)
- **Page margins**: `px-6` (24px)

---

## 🔤 Typography

### Font Sizes
```
text-xs   = 12px  → Labels, captions
text-sm   = 14px  → Body text, table cells
text-base = 16px  → Default, inputs
text-lg   = 18px  → Subheadings
text-xl   = 20px  → Section titles
text-2xl  = 24px  → Page titles
text-3xl  = 30px  → Large numbers, stats
```

### Font Weights
```
font-normal   = 400  → Body text
font-medium   = 500  → Labels, buttons
font-semibold = 600  → Headings
font-bold     = 700  → Emphasis
```

### Line Heights
- **Headings**: `1.2` (tight)
- **Body**: `1.5` (normal)
- **Captions**: `1.4` (relaxed)

---

## 🔘 Button System

### Primary Button
```tsx
className="
  px-4 py-2 
  bg-[#17C3A5] text-[#0B0B0F] 
  rounded-lg font-medium
  hover:bg-[#15B497]
  hover:shadow-lg hover:shadow-[#17C3A5]/20
  active:scale-95
  transition-all
"
```

### Secondary Button
```tsx
className="
  px-4 py-2
  bg-[#14141A] border border-white/10
  text-white rounded-lg font-medium
  hover:bg-[#1F1F27] hover:border-white/20
  transition-all
"
```

### Button States
- **Default**: Base styling
- **Hover**: Brightness +5%, shadow appears
- **Active**: Scale 0.95
- **Disabled**: Opacity 0.5, cursor-not-allowed
- **Loading**: Spinner inside button, text changes

---

## 📦 Card Component

### Standard Card
```tsx
className="
  bg-[#1A1A22] 
  border border-white/10 
  rounded-xl 
  p-6
  hover:border-[#17C3A5]/30
  transition-all
"
```

### Card Variants
- **Default**: White/10 border
- **Hover**: Brand color border
- **Selected**: Brand color border, slightly brighter background
- **Disabled**: 50% opacity

---

## 🎯 Status Indicators

### Badge Styling
Each status has a unique color with consistent structure:

```tsx
// Base structure
className="
  inline-flex items-center gap-1.5
  px-3 py-1
  rounded-full border text-xs font-medium
  [status-specific-colors]
"
```

### Status Colors
```css
PENDING          → Gray:   bg-[#6B7280]/10 text-[#6B7280] border-[#6B7280]/20
PENDING_TIMEOUT  → Orange: bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20
REGISTERED       → Blue:   bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/20
IN_PROCESS       → Purple: bg-[#A855F7]/10 text-[#A855F7] border-[#A855F7]/20
RESOLVED         → Green:  bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/20
REJECTED         → Red:    bg-[#EF4444]/10 text-[#EF4444] border-[#EF4444]/20
```

---

## 📝 Form Elements

### Input Field
```tsx
className="
  w-full px-4 py-3
  bg-[#14141A] border border-white/10
  rounded-lg text-white placeholder-[#A0A0B0]
  focus:outline-none 
  focus:ring-2 focus:ring-[#17C3A5] 
  focus:border-transparent
  transition-all
"
```

### Label
```tsx
className="
  block text-sm font-medium text-white mb-2
"
```

### Textarea
Same as input but with `resize-none` and defined rows.

---

## 🔔 Notifications (Toast)

### Success
- Background: `#1A1A22`
- Border: `#22C55E`
- Icon: Check circle
- Duration: 4s

### Error
- Background: `#1A1A22`
- Border: `#EF4444`
- Icon: X circle
- Duration: 5s

### Warning
- Background: `#1A1A22`
- Border: `#F59E0B`
- Icon: Alert triangle
- Duration: 6s

### Info
- Background: `#1A1A22`
- Border: `#3B82F6`
- Icon: Info circle
- Duration: 4s

---

## 🎭 Animation & Transitions

### Transition Timing
```css
transition-all /* 150ms ease-in-out */
duration-200   /* 200ms */
duration-300   /* 300ms */
```

### Hover Effects
- **Scale**: 1.02-1.05 for subtle lift
- **Brightness**: +5-10%
- **Shadow**: Soft glow appears
- **Border**: Color change

### Loading Animations
```css
animate-spin   /* Continuous rotation */
animate-pulse  /* Opacity pulse */
animate-bounce /* Slight bounce */
```

---

## 📊 Table Design

### Header Row
```tsx
className="
  border-b border-white/10 
  bg-[#14141A]/50
"
```

### Header Cell
```tsx
className="
  px-6 py-4 
  text-left text-xs font-medium 
  text-[#A0A0B0] uppercase tracking-wider
"
```

### Body Row
```tsx
className="
  hover:bg-[#14141A]/30 
  transition-colors 
  group
"
```

### Body Cell
```tsx
className="px-6 py-4"
```

---

## 🎨 Micro-interactions

### Button Click
```css
active:scale-95
transition-transform duration-100
```

### Card Hover
```css
hover:border-[#17C3A5]/30
hover:shadow-lg hover:shadow-[#17C3A5]/10
transition-all duration-200
```

### Focus States
```css
focus:outline-none
focus:ring-2 focus:ring-[#17C3A5]
focus:ring-offset-2 focus:ring-offset-[#0B0B0F]
```

---

## ♿ Accessibility

### Color Contrast Ratios
- **White on Dark Black**: 16.5:1 (AAA)
- **White on Card Background**: 14.8:1 (AAA)
- **Secondary Text on Background**: 5.2:1 (AA)
- **Neon Green on Dark**: 4.8:1 (AA)

### Focus Indicators
Always visible with brand color ring.

### ARIA Labels
All interactive elements have descriptive labels.

### Keyboard Navigation
- Tab order follows visual hierarchy
- Enter/Space activates buttons
- Escape closes modals
- Arrow keys for navigation (where applicable)

---

## 📐 Responsive Breakpoints

```css
sm:  640px  → Mobile landscape
md:  768px  → Tablet
lg:  1024px → Desktop
xl:  1280px → Large desktop
2xl: 1536px → Extra large
```

### Layout Strategy
- **Mobile-first**: Base styles for mobile
- **Progressive enhancement**: Add complexity at larger breakpoints
- **Fluid grids**: Use CSS Grid with auto-fit/auto-fill
- **Flexible images**: max-w-full h-auto

---

## 🎯 Component States

### Interactive Elements
1. **Default**: Base appearance
2. **Hover**: Visual feedback (color, shadow, scale)
3. **Active/Pressed**: Immediate feedback (scale down)
4. **Focus**: Keyboard navigation indicator
5. **Disabled**: Reduced opacity, no interaction
6. **Loading**: Spinner, disabled interaction

### Data States
1. **Empty**: Placeholder with CTA
2. **Loading**: Skeleton or spinner
3. **Error**: Error message with retry
4. **Success**: Content displayed
5. **Partial**: Some data loaded, some pending

---

## 🚀 Performance Considerations

### CSS Best Practices
- Use Tailwind utilities (optimized)
- Avoid complex animations on scroll
- Use `will-change` sparingly
- Prefer `transform` over absolute positioning

### Component Optimization
- Lazy load modals and heavy components
- Debounce search inputs
- Virtualize long lists
- Memoize expensive calculations

---

## 📋 Component Checklist

When creating a new component:

- [ ] Follows color system
- [ ] Uses spacing scale
- [ ] Has hover states
- [ ] Has focus states
- [ ] Has loading states
- [ ] Has error states
- [ ] Is keyboard accessible
- [ ] Has proper ARIA labels
- [ ] Is mobile responsive
- [ ] Uses proper semantic HTML
- [ ] Has smooth transitions
- [ ] Follows brand guidelines

---

## 🎨 Figma Export Guidelines

### Component Structure
1. **Base Component**: Default state
2. **Variants**: Hover, Active, Disabled, etc.
3. **Auto-layout**: Flexible spacing
4. **Constraints**: Responsive behavior

### Naming Convention
```
Component/Variant/State
Button/Primary/Default
Button/Primary/Hover
Button/Secondary/Disabled
```

### Properties
- **Size**: Small, Medium, Large
- **State**: Default, Hover, Active, Disabled
- **Type**: Primary, Secondary, Tertiary

---

This design system ensures consistency, scalability, and maintainability across the entire Joinnus Refund Management Dashboard.
