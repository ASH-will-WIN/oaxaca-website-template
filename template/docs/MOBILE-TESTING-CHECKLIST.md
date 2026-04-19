# Mobile Testing Checklist

**Use this before delivering ANY website built with this template**

## Essential Mobile Tests

### 1. Screen Size Testing
Test at these specific breakpoints:
- [ ] **375px** (iPhone SE, small Android)
- [ ] **414px** (iPhone Pro Max, large Android)
- [ ] **768px** (iPad, tablets)
- [ ] **1024px** (laptops, large tablets)

### 2. Navigation Testing
- [ ] Mobile hamburger button is visible and clickable
- [ ] Menu opens to cover full screen
- [ ] Links are large enough to tap easily (44px+)
- [ ] Menu closes when clicking outside
- [ ] Menu closes when clicking a link
- [ ] No horizontal scroll in navigation

### 3. Content Testing
- [ ] No horizontal scrolling on ANY section
- [ ] All images scale without overflowing
- [ ] Text readable without zooming (min 16px)
- [ ] Buttons show tap feedback
- [ ] All sections stack vertically on mobile
- [ ] Grids collapse to single column

### 4. Form Testing
- [ ] All input fields are at least 48px tall
- [ ] Proper input types (tel for phone, email for email)
- [ ] No accidental zoom on iOS when tapping inputs
- [ ] Labels visible and clear
- [ ] Submit button large enough to tap
- [ ] Form submits successfully on mobile

### 5. Touch Interaction Testing
- [ ] All clickable elements have 44px+ touch target
- [ ] Adequate spacing between buttons (8px minimum)
- [ ] Swipe/scroll works smoothly
- [ ] No accidental taps on adjacent elements
- [ ] Hover effects have touch equivalents (or fade gracefully)

### 6. Performance Testing
- [ ] Page loads in under 3 seconds on 4G
- [ ] Images are optimized (hero <100KB on mobile)
- [ ] Animations run smoothly (60fps)
- [ ] Preloader shows and fades correctly
- [ ] No console errors in mobile DevTools

### 7. Visual Testing
- [ ] Hero section impactful on small screen
- [ ] Typography hierarchy clear
- [ ] Colors have sufficient contrast
- [ ] Spacing feels comfortable (not cramped)
- [ ] No text cutoff or overflow

## Browser DevTools Quick Reference

### Chrome DevTools
1. Right-click → Inspect
2. Click "Toggle device toolbar" icon (or Cmd+Shift+M / Ctrl+Shift+M)
3. Select device from dropdown (iPhone SE, iPhone 12 Pro, etc.)
4. Refresh page to test preloader
5. Test form submissions

### Safari DevTools (iOS Testing)
1. Safari → Develop → Show Web Inspector
2. Connect iPhone via USB
3. Select device and page
4. Full iOS simulation with touch

### Firefox DevTools
1. Right-click → Inspect Element
2. Click "responsive design mode" (or Cmd+Shift+M)
3. Test different devices

## Real Device Testing (RECOMMENDED)

DevTools is helpful but **always test on actual phone if possible:**

1. **Share your preview link** to your phone
2. Test mobile menu repeatedly
3. Try typing in forms
4. Check load times on actual cellular data
5. Test on different devices (iOS and Android)
6. Scroll through entire page quickly - check for jank

## Common Mobile Issues & Quick Fixes

### Issue: Horizontal scrolling on mobile
**Fix:** Check for:
- Fixed widths on elements
- Padding that exceeds container width
- Images without `max-width: 100%`
- Long unbroken strings (use `word-break: break-word`)

### Issue: Text too small to read
**Fix:** Increase base font size to `16px` minimum
```css
body { font-size: 16px; }
```

### Issue: iOS zooms when tapping input
**Fix:** Ensure font-size is at least 16px on all inputs
```css
input, select, textarea { font-size: 16px; }
```

### Issue: Touch targets too small
**Fix:** Minimum button height
```css
.btn { min-height: 44px; padding: 12px 24px; }
```

### Issue: Menu cut off on the side
**Fix:** Check viewport meta tag
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

## Template Components Include Mobile Styles

**These CSS files have mobile-first styles built-in:**

- ✅ `css/mobile-first.css` - All responsive breakpoints
- ✅ `css/core.css` - Base mobile styles
- ✅ All component HTML files - Mobile-friendly markup

**You don't need to write mobile CSS** - just include `mobile-first.css`

## Final Quality Gate

**Before sending to client, answer YES to all:**

1. Can a user complete the entire journey on a phone without frustration?
2. Would you trust this business with your money if you saw it on your phone?
3. Does it load quickly on cellular data?
4. Can I tap the right thing every time (no fat-finger errors)?

**If any answer is NO, fix it before delivery.**

## Automated Mobile Testing Tools

- **Google PageSpeed Insights** - Mobile performance scoring
- **Lighthouse** (in DevTools) - Mobile audit
- **GTmetrix** - Mobile load time testing
- **WebPageTest** - Real device testing on various mobiles

---

**Remember**: Most web traffic is mobile. If it doesn't work perfectly on phone, it doesn't work.
