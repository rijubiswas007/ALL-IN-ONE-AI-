# AI HUB CENTRAL - Button System Visual Reference

## Button Hierarchy

```
┌─────────────────────────────────────────────────────┐
│          PRIMARY BUTTON (.btn-primary)              │
│                                                     │
│  Used for: Main actions, AI Filter, Launch buttons │
│  Dark: Navy bg → Cyan on hover                     │
│  Light: White bg → Cyan on hover                   │
│  States: Default, Hover, Active, Focus, Disabled   │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│       SECONDARY BUTTON (.btn-secondary/.filter-btn) │
│                                                     │
│  Used for: Filter pills, Category buttons           │
│  Dark: Dark glass → Brighter on hover              │
│  Light: Light glass → Blue border on hover          │
│  Active: Full gradient blue background              │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│      LAUNCH BUTTON (.btn-launch)                    │
│                                                     │
│  Used for: "Launch Site" CTA on AI cards           │
│  Size: 0.625rem/1.25rem (smaller)                   │
│  Style: Primary gradient with enhanced hover       │
│  Effect: Scale(1.02) + shadow on hover            │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│      PRICING BADGE (.btn-price)                    │
│                                                     │
│  Free: Blue background with cyan text              │
│  Paid: Pink background with pink text              │
│  Size: 0.5rem/1rem padding (small)                 │
│  Non-interactive badge                             │
└─────────────────────────────────────────────────────┘
```

---

## Color States Reference

### PRIMARY BUTTON - Dark Mode
```
Default:    #0f172a → #1a1f3a gradient, #ffffff text
Hover:      #0ea5e9 → #0284c7 gradient
Active:     #0284c7 → #0369a1 gradient
Focus:      2px #0ea5e9 outline
Disabled:   0.5 opacity
```

### PRIMARY BUTTON - Light Mode
```
Default:    #ffffff → #f0f4f8 gradient, #0f172a text
Hover:      #0ea5e9 → #0284c7 gradient, #ffffff text
Active:     #0284c7 → #0369a1 gradient
Focus:      2px #0ea5e9 outline
Disabled:   0.5 opacity
```

### SECONDARY BUTTON - Dark Mode
```
Default:    rgba(30,41,59,0.7) with blur, #cbd5e1 text
Hover:      rgba(30,41,59,0.95) with blur, #0ea5e9 text
Active:     #0ea5e9 → #0284c7 gradient, #0f172a text
Focus:      2px #0ea5e9 outline
```

### SECONDARY BUTTON - Light Mode
```
Default:    rgba(255,255,255,0.6) with blur, #475569 text
Hover:      rgba(255,255,255,0.9) with blur, #0ea5e9 text
Active:     #0ea5e9 → #0284c7 gradient, #ffffff text
Focus:      2px #0ea5e9 outline
```

---

## Animation Timeline

```
Hover Animation:
0ms     → -1px translateY
         → Shadow 0 8px 24px rgba(14,165,233,0.25)
200ms   → Transition complete (0.25s cubic-bezier)

Active Animation:
0ms     → scale(0.98)
50ms    → Complete press effect
100ms   → Spring back to normal

Focus Animation:
0ms     → 2px solid #0ea5e9 outline
         → 2px outline-offset

Background Animation:
0s      → Start position
7.5s    → Midpoint gradient shift
15s     → Back to start (infinite loop)
```

---

## Layout Examples

### AI Filter Button
```html
<button class="btn btn-primary">
  <svg>...</svg>
  AI Filter
</button>

Padding: 0.75rem 1.5rem
Gap: 0.5rem (between icon and text)
Height: ~44px (touch target minimum)
```

### Category Filter Pills
```html
<button class="filter-btn">
  <svg>...</svg>
  Category Name
</button>

Multiple in flex row with gap-3
Wrap on mobile
```

### AI Card CTA
```html
<a href="url" class="btn btn-launch">
  Launch
  <svg>...</svg>
</a>

Padding: 0.625rem 1.25rem
Height: ~36px (smaller, card context)
Flex layout with gap
```

### Pricing Badge
```html
<span class="btn btn-price">Free</span>
<span class="btn btn-price paid">Paid</span>

Non-interactive
Small padding: 0.5rem 1rem
Positioned top-right on cards
```

---

## Theme Support

### Dark Mode Activation
```html
<html class="dark">
```

Automatically applies:
- Dark background gradients
- Light text colors
- Adjusted glass morphism values
- Dark card backgrounds
- Proper contrast ratios

### Light Mode (Default)
No class needed - defaults to light theme
Can explicitly use `<html class="light">`

---

## Responsive Behavior

### Mobile (< 640px)
- Full-width button areas
- Pills stack on multiple rows
- Touch targets maintained (44px+)
- Single column AI grid

### Tablet (640px - 1024px)
- Buttons with proper spacing
- 2 column AI grid
- Filter pills may wrap
- Responsive text sizes

### Desktop (> 1024px)
- Buttons maintain size
- 3-4 column AI grid
- All filter pills in single row
- Maximum spacing applied

---

## Performance Characteristics

### Animation Performance
- 60fps target maintained
- GPU-accelerated transforms
- will-change: transform used
- Blur effects optimized

### File Sizes
- No external button libraries
- Pure CSS implementation
- Lightweight JS handlers
- SVG icons inline

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS 14+, Android 10+)

---

## Accessibility Checklist

✅ Keyboard focusable buttons
✅ Focus outline visible (2px)
✅ Color contrast WCAG AA
✅ Disabled state indicated
✅ Icons + text together
✅ Semantic HTML buttons
✅ No keyboard traps
✅ Proper ARIA labels (if needed)
✅ Touch targets 44px minimum
✅ No flashing/strobing effects

---

## Code Examples

### Creating a Custom Button
```css
.btn-custom {
    background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
    color: #ffffff;
    border-color: #6366f1;
}

.btn-custom:hover:not(:disabled) {
    background: linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%);
    border-color: #8b5cf6;
    box-shadow: 0 12px 32px rgba(99, 102, 241, 0.4);
}
```

### Disable a Button
```html
<button class="btn btn-primary" disabled>
  Disabled
</button>

CSS automatically handles:
- 0.5 opacity
- not-allowed cursor
- No hover effects
```

### Icon with Text
```html
<button class="btn btn-primary">
  <svg class="h-5 w-5" ...></svg>
  Button Text
</button>

Gap: 0.5rem (automatic)
Flex alignment: center (automatic)
```

---

## Quick Styling Reference

| Property | Value | Use |
|----------|-------|-----|
| border-radius | 0.75rem | All buttons |
| padding | 0.75rem 1.5rem | Standard buttons |
| font-weight | 600 | Button text |
| font-family | Inter | All buttons |
| transition | 0.25s cubic-bezier | All animations |
| gap | 0.5rem | Icon-text spacing |
| box-shadow | 0 4px 12px rgba(...) | Default state |

---

## Testing Recommendations

1. **Visual Testing**
   - [ ] All button states in light mode
   - [ ] All button states in dark mode
   - [ ] Hover effects smooth
   - [ ] Active states press animation

2. **Interaction Testing**
   - [ ] Click functionality works
   - [ ] Links open in new tab
   - [ ] Filter buttons update content
   - [ ] Dropdown opens/closes

3. **Responsive Testing**
   - [ ] Mobile: Buttons stack properly
   - [ ] Tablet: Layout adapts
   - [ ] Desktop: Full layout works
   - [ ] Touch targets adequate

4. **Performance Testing**
   - [ ] Background animation smooth
   - [ ] No jank on scroll
   - [ ] Button interactions responsive
   - [ ] No memory leaks

5. **Accessibility Testing**
   - [ ] Keyboard navigation works
   - [ ] Tab order logical
   - [ ] Focus visible
   - [ ] Screen reader compatible

---

**Last Updated:** January 3, 2026
**Status:** Production Ready ✅
**Version:** 2.0
