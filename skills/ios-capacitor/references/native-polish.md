# Native Polish & iOS Design Excellence

Proactive design suggestions for making Capacitor apps feel indistinguishable from native iOS apps. Use these patterns to add polish, micro-interactions, and premium feel.

---

## When to Use This Guide

**Proactive suggestion pattern:**

When implementing any new feature, check this guide and suggest relevant polish:

| Feature | Suggest |
|---------|---------|
| New tab navigation | Haptic feedback + iOS spring animation |
| New modal/overlay | Frosted glass + safe area insets |
| List view | Pull-to-refresh + swipe gestures + skeleton loading |
| Form input | Keyboard avoidance + focus scroll + haptic validation |
| Navigation transition | iOS spring curve + GPU transforms |
| Booking confirmation | Success haptic + celebration animation |
| Toggle/switch | Selection haptic + spring animation |
| Card interaction | Swipe gesture + press scale + haptic |
| Image gallery | Scroll snap + lazy loading + pinch zoom |
| Bottom sheet | Rubber-band drag + frosted glass |

**Rule:** Don't wait to be asked — proactively suggest polish that fits the context.

---

## 1. Haptic Feedback

### Installation

```bash
npm install @capacitor/haptics
npx cap sync ios
```

### Import

```javascript
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
```

---

### Impact Feedback (Physical Interaction)

**Light impact** — For subtle interactions:

```javascript
// Button tap
await Haptics.impact({ style: ImpactStyle.Light });

// List item tap
document.querySelectorAll('.list-item').forEach(item => {
  item.addEventListener('click', () => {
    Haptics.impact({ style: ImpactStyle.Light });
  });
});
```

**Medium impact** — For stronger interactions:

```javascript
// Tab switch
await Haptics.impact({ style: ImpactStyle.Medium });

// Card swipe
swipeElement.addEventListener('swipeend', () => {
  Haptics.impact({ style: ImpactStyle.Medium });
});
```

**Heavy impact** — For significant actions:

```javascript
// Pull-to-refresh trigger
if (pullDistance > threshold) {
  await Haptics.impact({ style: ImpactStyle.Heavy });
  triggerRefresh();
}

// Delete action
deleteButton.addEventListener('click', () => {
  Haptics.impact({ style: ImpactStyle.Heavy });
  confirmDelete();
});
```

---

### Selection Feedback (Picker-Style Interactions)

```javascript
// Segmented control / tabs
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    Haptics.selectionChanged();
  });
});

// Slider / picker scrolling
let lastValue = 0;
slider.addEventListener('input', (e) => {
  if (Math.floor(e.target.value) !== lastValue) {
    Haptics.selectionChanged();
    lastValue = Math.floor(e.target.value);
  }
});

// Carousel snap
carousel.addEventListener('scroll', debounce(() => {
  Haptics.selectionChanged();
}, 150));
```

---

### Notification Feedback (Success/Warning/Error)

```javascript
// Success (booking confirmed, form submitted)
await Haptics.notification({ type: NotificationType.Success });

// Warning (low battery, unsaved changes)
await Haptics.notification({ type: NotificationType.Warning });

// Error (payment failed, invalid input)
await Haptics.notification({ type: NotificationType.Error });
```

**Full example (form submission):**

```javascript
async function submitBooking(data) {
  try {
    const response = await fetch('/api/bookings', {
      method: 'POST',
      body: JSON.stringify(data)
    });
    
    if (response.ok) {
      await Haptics.notification({ type: NotificationType.Success });
      showSuccessMessage('Booking confirmed!');
    } else {
      await Haptics.notification({ type: NotificationType.Error });
      showErrorMessage('Booking failed');
    }
  } catch (error) {
    await Haptics.notification({ type: NotificationType.Error });
    showErrorMessage('Network error');
  }
}
```

---

### Haptic Patterns for Common Actions

```javascript
// Toggle switch
toggle.addEventListener('change', (e) => {
  if (e.target.checked) {
    Haptics.notification({ type: NotificationType.Success });
  } else {
    Haptics.impact({ style: ImpactStyle.Light });
  }
});

// Card swipe to delete
card.addEventListener('swipeleft', () => {
  Haptics.impact({ style: ImpactStyle.Medium });
  showDeleteConfirm();
});

// Pull-to-refresh
let pullDistance = 0;
document.addEventListener('touchmove', (e) => {
  pullDistance = e.touches[0].clientY;
  
  if (pullDistance > threshold && !triggered) {
    Haptics.impact({ style: ImpactStyle.Heavy });
    triggered = true;
    refresh();
  }
});

// Long press
let pressTimer;
element.addEventListener('touchstart', () => {
  pressTimer = setTimeout(() => {
    Haptics.impact({ style: ImpactStyle.Medium });
    showContextMenu();
  }, 500);
});
element.addEventListener('touchend', () => {
  clearTimeout(pressTimer);
});
```

---

## 2. Safe Area Handling

### Viewport Meta Tag (REQUIRED)

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

**Critical:** `viewport-fit=cover` is REQUIRED for safe area insets to work.

---

### CSS Safe Area Variables

**Available variables:**
- `env(safe-area-inset-top)` — Notch / Dynamic Island
- `env(safe-area-inset-bottom)` — Home indicator
- `env(safe-area-inset-left)` — Landscape left edge
- `env(safe-area-inset-right)` — Landscape right edge

---

### Top Header / Navigation Bar

```css
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 60px;
  
  /* Safe area padding */
  padding-top: env(safe-area-inset-top);
  
  /* Total height including safe area */
  height: calc(60px + env(safe-area-inset-top));
  
  background: white;
  z-index: 100;
}

.header-content {
  height: 60px; /* Fixed content height */
  display: flex;
  align-items: center;
  padding: 0 16px;
}
```

---

### Bottom Navigation / Tab Bar

```css
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 60px;
  
  /* Safe area padding */
  padding-bottom: env(safe-area-inset-bottom);
  
  /* Total height including safe area */
  height: calc(60px + env(safe-area-inset-bottom));
  
  background: white;
  box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
}

.bottom-nav-content {
  height: 60px; /* Fixed content height */
  display: flex;
  justify-content: space-around;
  align-items: center;
}
```

---

### Full-Screen Modal with Safe Areas

```css
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  
  /* Extend into safe areas */
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
  
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
}

.modal-content {
  background: white;
  border-radius: 20px;
  padding: 24px;
  margin: 16px;
  
  /* Additional safe area padding if needed */
  margin-bottom: calc(16px + env(safe-area-inset-bottom));
}
```

---

### Scrollable Content with Fixed Header/Footer

```css
.page {
  padding-top: calc(60px + env(safe-area-inset-top)); /* Header height */
  padding-bottom: calc(60px + env(safe-area-inset-bottom)); /* Footer height */
}
```

---

### Landscape Support

```css
.sidebar {
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
}

/* Full coverage */
.full-bleed {
  padding: 
    env(safe-area-inset-top) 
    env(safe-area-inset-right) 
    env(safe-area-inset-bottom) 
    env(safe-area-inset-left);
}
```

---

## 3. Native-Feel Animations

### iOS Spring Curve (The Secret Sauce)

**Standard iOS spring:**

```css
.animated-element {
  transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
```

**Quick snap (tab switches):**

```css
.tab-content {
  transition: transform 0.25s cubic-bezier(0.36, 0.66, 0.04, 1);
}
```

**Bouncy (modals, sheets):**

```css
.modal {
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
```

---

### GPU-Accelerated Transforms

**❌ BAD (causes repaints):**

```css
.slide-in {
  left: -100%;
  transition: left 0.3s;
}

.slide-in.active {
  left: 0;
}
```

**✅ GOOD (GPU-accelerated):**

```css
.slide-in {
  transform: translateX(-100%);
  transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  will-change: transform;
}

.slide-in.active {
  transform: translateX(0);
}
```

**GPU-safe properties:**
- `transform` (translate, scale, rotate)
- `opacity`

**Avoid animating:**
- `width`, `height`, `top`, `left`, `right`, `bottom`
- `margin`, `padding`
- `background-color` (use `opacity` on overlay instead)

---

### requestAnimationFrame (Not setTimeout)

**❌ BAD:**

```javascript
setTimeout(() => {
  element.style.transform = 'translateY(0)';
}, 16);
```

**✅ GOOD:**

```javascript
requestAnimationFrame(() => {
  element.style.transform = 'translateY(0)';
});
```

**For multi-frame animations:**

```javascript
function smoothScroll(element, target) {
  const start = element.scrollTop;
  const distance = target - start;
  const duration = 500;
  let startTime = null;
  
  function animate(currentTime) {
    if (!startTime) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // iOS spring easing
    const eased = easeOutCubic(progress);
    element.scrollTop = start + distance * eased;
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }
  
  requestAnimationFrame(animate);
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}
```

---

### Skeleton Screens (Better Than Spinners)

**HTML:**

```html
<div class="card skeleton">
  <div class="skeleton-image"></div>
  <div class="skeleton-title"></div>
  <div class="skeleton-text"></div>
  <div class="skeleton-text short"></div>
</div>
```

**CSS:**

```css
.skeleton {
  background: #f0f0f0;
  border-radius: 12px;
  overflow: hidden;
}

.skeleton-image,
.skeleton-title,
.skeleton-text {
  background: linear-gradient(
    90deg,
    #f0f0f0 0%,
    #e0e0e0 50%,
    #f0f0f0 100%
  );
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s ease-in-out infinite;
}

.skeleton-image {
  height: 200px;
  margin-bottom: 16px;
}

.skeleton-title {
  height: 24px;
  width: 70%;
  margin-bottom: 12px;
  border-radius: 4px;
}

.skeleton-text {
  height: 16px;
  width: 100%;
  margin-bottom: 8px;
  border-radius: 4px;
}

.skeleton-text.short {
  width: 60%;
}

@keyframes skeleton-loading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
```

**Usage:**

```javascript
// Show skeleton while loading
const container = document.querySelector('.bookings');
container.innerHTML = skeletonHTML;

// Replace with real content
const bookings = await fetchBookings();
container.innerHTML = renderBookings(bookings);
```

---

## 4. Micro-Interactions

### Pull-to-Refresh with Rubber-Band

```javascript
let startY = 0;
let currentY = 0;
let isPulling = false;
const threshold = 80;

document.addEventListener('touchstart', (e) => {
  if (window.scrollY === 0) {
    startY = e.touches[0].clientY;
    isPulling = true;
  }
});

document.addEventListener('touchmove', (e) => {
  if (!isPulling) return;
  
  currentY = e.touches[0].clientY;
  const pullDistance = Math.max(0, currentY - startY);
  
  // Rubber-band effect (diminishing returns)
  const rubberBand = Math.pow(pullDistance, 0.7);
  
  refreshIndicator.style.transform = `translateY(${rubberBand}px)`;
  refreshIndicator.style.opacity = Math.min(rubberBand / threshold, 1);
  
  if (rubberBand > threshold) {
    refreshIndicator.classList.add('ready');
  } else {
    refreshIndicator.classList.remove('ready');
  }
});

document.addEventListener('touchend', async () => {
  if (!isPulling) return;
  
  const pullDistance = Math.pow(Math.max(0, currentY - startY), 0.7);
  
  if (pullDistance > threshold) {
    await Haptics.impact({ style: ImpactStyle.Heavy });
    await refresh();
  }
  
  refreshIndicator.style.transform = '';
  refreshIndicator.style.opacity = '';
  refreshIndicator.classList.remove('ready');
  isPulling = false;
});
```

---

### Swipe Gestures on Cards

```javascript
let startX = 0;
let currentX = 0;

card.addEventListener('touchstart', (e) => {
  startX = e.touches[0].clientX;
});

card.addEventListener('touchmove', (e) => {
  currentX = e.touches[0].clientX;
  const deltaX = currentX - startX;
  
  // Only allow left swipe (for delete)
  if (deltaX < 0) {
    card.style.transform = `translateX(${deltaX}px)`;
    
    // Show delete button when swiped far enough
    if (Math.abs(deltaX) > 80) {
      deleteButton.classList.add('visible');
      Haptics.selectionChanged();
    } else {
      deleteButton.classList.remove('visible');
    }
  }
});

card.addEventListener('touchend', () => {
  const deltaX = currentX - startX;
  
  if (Math.abs(deltaX) > 120) {
    // Swipe complete — delete
    Haptics.impact({ style: ImpactStyle.Medium });
    card.style.transform = 'translateX(-100%)';
    setTimeout(() => deleteCard(), 300);
  } else {
    // Snap back
    card.style.transform = '';
    deleteButton.classList.remove('visible');
  }
});
```

---

### Scroll Snap for Carousels

```css
.carousel {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none; /* Firefox */
}

.carousel::-webkit-scrollbar {
  display: none; /* Chrome, Safari */
}

.carousel-item {
  flex: 0 0 80%;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  margin-right: 16px;
}
```

**JavaScript (haptic on snap):**

```javascript
let lastIndex = 0;

carousel.addEventListener('scroll', debounce(() => {
  const scrollLeft = carousel.scrollLeft;
  const itemWidth = carousel.querySelector('.carousel-item').offsetWidth + 16;
  const currentIndex = Math.round(scrollLeft / itemWidth);
  
  if (currentIndex !== lastIndex) {
    Haptics.selectionChanged();
    updateDots(currentIndex);
    lastIndex = currentIndex;
  }
}, 100));

function debounce(fn, delay) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}
```

---

### Button Press Effect

```css
.button {
  transition: transform 0.1s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.button:active {
  transform: scale(0.97);
}
```

**With haptic:**

```javascript
button.addEventListener('touchstart', () => {
  Haptics.impact({ style: ImpactStyle.Light });
});
```

---

## 5. Performance Polish

### Disable Overscroll Bounce (Where Inappropriate)

```css
body {
  overscroll-behavior: none; /* Disable bounce */
  -webkit-overflow-scrolling: touch; /* Momentum scrolling */
}

/* Allow bounce on specific scrollable containers */
.scrollable-list {
  overscroll-behavior: auto;
}
```

---

### Prevent Unintended Interactions

```css
/* Disable text selection on UI chrome */
.header, .button, .tab, .nav {
  -webkit-user-select: none;
  user-select: none;
}

/* Disable callout on long-press */
.button, img {
  -webkit-touch-callout: none;
}

/* Prevent double-tap zoom */
button, a {
  touch-action: manipulation;
}

/* Remove tap highlight */
* {
  -webkit-tap-highlight-color: transparent;
}
```

---

### Image Loading Optimization

```html
<img 
  src="image.jpg" 
  loading="lazy" 
  decoding="async"
  alt="Description"
  width="300"
  height="200"
>
```

**Lazy loading with placeholder:**

```html
<img 
  src="placeholder.jpg" 
  data-src="real-image.jpg"
  loading="lazy"
  decoding="async"
  class="lazy-image"
>
```

```javascript
const images = document.querySelectorAll('.lazy-image');
const imageObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      imageObserver.unobserve(img);
    }
  });
});

images.forEach(img => imageObserver.observe(img));
```

---

### Font Loading Strategy

```css
@font-face {
  font-family: 'CustomFont';
  src: url('font.woff2') format('woff2');
  font-display: swap; /* Show fallback immediately */
}
```

**Preload critical fonts:**

```html
<link rel="preload" href="font.woff2" as="font" type="font/woff2" crossorigin>
```

---

### Input Focus Performance

```css
/* Prevent layout shift when focused */
input {
  border: 2px solid transparent;
  transition: border-color 0.2s;
}

input:focus {
  border-color: blue;
  outline: none;
}
```

---

## 6. Glassmorphism / Frosted Glass

### iOS Vibrancy Effect

```css
.frosted-glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.frosted-glass-dark {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

---

### Modal Overlay with Blur

```css
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}
```

---

### Frosted Tab Bar

```css
.tab-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: calc(60px + env(safe-area-inset-bottom));
  padding-bottom: env(safe-area-inset-bottom);
  
  /* Frosted glass */
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.05);
}
```

---

### Notification Card

```css
.notification-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-radius: 16px;
  padding: 16px;
  margin: 16px;
  box-shadow: 
    0 10px 30px rgba(0, 0, 0, 0.1),
    0 1px 8px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.5);
}
```

---

## 7. Complete Example: Premium Booking Card

Putting it all together:

```html
<div class="booking-card" data-booking-id="123">
  <div class="card-content">
    <h3>The Ritz-Carlton, Dubai</h3>
    <p>Tonight, 7:00 PM · 2 guests</p>
  </div>
  <div class="card-actions">
    <button class="delete-btn">Delete</button>
  </div>
</div>
```

```css
.booking-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-radius: 16px;
  padding: 20px;
  margin: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  
  transition: transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  touch-action: pan-y;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.booking-card:active {
  transform: scale(0.98);
}

.card-actions {
  position: absolute;
  right: -80px;
  top: 50%;
  transform: translateY(-50%);
  opacity: 0;
  transition: opacity 0.2s;
}

.card-actions.visible {
  opacity: 1;
}

.delete-btn {
  background: #ff3b30;
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
}
```

```javascript
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

class BookingCard {
  constructor(element) {
    this.element = element;
    this.startX = 0;
    this.currentX = 0;
    this.deleteBtn = element.querySelector('.delete-btn');
    
    this.setupSwipe();
    this.setupTap();
  }
  
  setupSwipe() {
    this.element.addEventListener('touchstart', (e) => {
      this.startX = e.touches[0].clientX;
    });
    
    this.element.addEventListener('touchmove', (e) => {
      this.currentX = e.touches[0].clientX;
      const deltaX = this.currentX - this.startX;
      
      if (deltaX < 0) {
        this.element.style.transform = `translateX(${deltaX}px)`;
        
        if (Math.abs(deltaX) > 80) {
          this.element.querySelector('.card-actions').classList.add('visible');
          Haptics.selectionChanged();
        }
      }
    });
    
    this.element.addEventListener('touchend', () => {
      const deltaX = this.currentX - this.startX;
      
      if (Math.abs(deltaX) > 120) {
        this.delete();
      } else {
        this.reset();
      }
    });
  }
  
  setupTap() {
    this.element.addEventListener('click', async () => {
      await Haptics.impact({ style: ImpactStyle.Light });
      this.open();
    });
  }
  
  async delete() {
    await Haptics.impact({ style: ImpactStyle.Medium });
    
    this.element.style.transform = 'translateX(-100%)';
    this.element.style.opacity = '0';
    
    setTimeout(async () => {
      await fetch(`/api/bookings/${this.element.dataset.bookingId}`, {
        method: 'DELETE'
      });
      
      await Haptics.notification({ type: NotificationType.Success });
      this.element.remove();
    }, 300);
  }
  
  reset() {
    this.element.style.transform = '';
    this.element.querySelector('.card-actions').classList.remove('visible');
  }
  
  open() {
    window.location.href = `/bookings/${this.element.dataset.bookingId}`;
  }
}

// Initialize all cards
document.querySelectorAll('.booking-card').forEach(card => {
  new BookingCard(card);
});
```

---

## Quick Reference

| Polish Element | When to Suggest |
|---------------|----------------|
| **Haptics** | All interactive elements |
| **Safe area** | Headers, footers, modals, full-screen |
| **iOS spring** | All transitions |
| **Skeleton** | Any async content loading |
| **Swipe gestures** | Lists, cards, carousels |
| **Frosted glass** | Overlays, modals, tab bars |
| **Pull-to-refresh** | Feed/list views |
| **Scroll snap** | Carousels, pickers |
| **Button press** | All tappable elements |
| **GPU transforms** | All animations |

---

**Rule for agents: When implementing a feature, don't just make it work — make it feel native. Check this guide and proactively suggest 2-3 polish items that fit the context.**
