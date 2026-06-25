# WKWebView Quirks & Gotchas

Deep dive into WKWebView-specific behavior, keyboard handling, scroll issues, CSS injection, and JavaScript bridge patterns.

---

## Keyboard Handling

### The Problem

iOS keyboard behavior in WKWebView is fundamentally different from Mobile Safari:

1. **Default behavior:** Keyboard pushes content up by shrinking viewport
2. **Issue:** Breaks `position: fixed` elements (modals, headers, footers)
3. **Side effect:** Content can get stuck under keyboard or offset incorrectly

### The Root Fix: Interactive Keyboard

**Config:** `capacitor.config.json`

```json
{
  "ios": {
    "interactiveKeyboard": true,
    "scrollEnabled": false,
    "contentInset": "never"
  }
}
```

**What `interactiveKeyboard` does:**
- Keyboard slides over content (doesn't resize viewport)
- `position: fixed` elements stay fixed relative to viewport
- `window.visualViewport` API works correctly
- Requires native rebuild to take effect

**Alternative:** `visualViewport` API (less reliable without native support)

```javascript
// Detect keyboard show/hide
window.visualViewport.addEventListener('resize', () => {
  const keyboardHeight = window.innerHeight - window.visualViewport.height;
  if (keyboardHeight > 0) {
    console.log('Keyboard visible:', keyboardHeight);
  }
});
```

**Warning:** Without `interactiveKeyboard: true`, `visualViewport` can cause:
- Header offset on keyboard open
- Content jump when keyboard dismisses
- Incorrect scroll position restoration

---

### CSS Workarounds (When Native Support Unavailable)

**Lock body scroll when modal opens:**

```javascript
// Save current scroll position
const scrollY = window.scrollY;

// Inject style tag (not inline style!)
const style = document.createElement('style');
style.id = 'keyboard-fix';
style.textContent = `
  body.modal-open {
    position: fixed !important;
    top: -${scrollY}px;
    width: 100%;
    overflow: hidden;
  }
`;
document.head.appendChild(style);
document.body.classList.add('modal-open');

// On close: restore
document.body.classList.remove('modal-open');
document.getElementById('keyboard-fix')?.remove();
window.scrollTo(0, scrollY);
```

**Why this pattern?**
- `position: fixed` prevents scroll during keyboard interaction
- `top: -scrollY` maintains visual position
- `!important` requires `<style>` tag (silently ignored in inline styles)
- Scroll position manually restored on modal close

---

### Input Focus & Keyboard Type

**Trigger specific keyboards:**

```html
<!-- Numeric keyboard -->
<input type="tel" inputmode="numeric">

<!-- Email keyboard -->
<input type="email">

<!-- URL keyboard -->
<input type="url">

<!-- Decimal keyboard -->
<input type="number" step="0.01">

<!-- Zip code (numeric without +/-) -->
<input type="text" pattern="[0-9]*">
```

**Programmatic focus:**

```javascript
// Must be triggered by user gesture
document.getElementById('myInput').focus();

// For contenteditable divs
const div = document.querySelector('[contenteditable]');
div.focus();
const range = document.createRange();
range.selectNodeContents(div);
const sel = window.getSelection();
sel.removeAllRanges();
sel.addRange(range);
```

**Warning:** `focus()` may not show keyboard if not triggered by user interaction.

---

## Scroll Behavior

### Bounce Scroll Prevention

**Config:**

```json
{
  "ios": {
    "scrollEnabled": false
  }
}
```

**Effect:** Disables elastic "bounce" scroll at document edges.

**Alternative (CSS only):**

```css
html, body {
  overscroll-behavior: none;
  -webkit-overflow-scrolling: touch;
}
```

**Warning:** `scrollEnabled: false` + custom scrollable divs may conflict. Test carefully.

---

### Fixed Positioning with Scroll

**Problem:** `position: fixed` + scrollable content + keyboard = broken layout

**Solution:**

1. **Preferred:** Enable `interactiveKeyboard: true`
2. **Workaround:** Lock body scroll when modal/keyboard active (see above)

**Pattern for scrollable modals:**

```css
.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
}

.modal-content {
  position: absolute;
  top: 50px; /* header height */
  bottom: 0;
  left: 0;
  right: 0;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
}
```

**Why this works:**
- `.modal` is fixed to viewport (doesn't move with keyboard)
- `.modal-content` scrolls internally
- `-webkit-overflow-scrolling: touch` enables momentum scrolling

---

## CSS Injection Gotchas

### `!important` in Inline Styles

**Broken (silently ignored):**

```javascript
element.style.cssText = "position: fixed !important; width: 100%;";
// !important is stripped, becomes: position: fixed; width: 100%;
```

**Working:**

```javascript
const style = document.createElement('style');
style.textContent = `
  .my-class {
    position: fixed !important;
    width: 100%;
  }
`;
document.head.appendChild(style);
element.classList.add('my-class');
```

**Why:** WebKit's inline style parser doesn't support `!important`. Always use `<style>` tags.

---

### Safe Style Injection Pattern

```javascript
function injectCSS(css, id = 'dynamic-styles') {
  let style = document.getElementById(id);
  if (!style) {
    style = document.createElement('style');
    style.id = id;
    document.head.appendChild(style);
  }
  style.textContent = css;
}

// Usage
injectCSS(`
  body.lock-scroll {
    position: fixed !important;
    width: 100%;
  }
`, 'scroll-lock');
```

**Benefits:**
- `!important` works correctly
- Can be updated without creating new elements
- Easy to remove: `document.getElementById('scroll-lock').remove()`

---

## JavaScript Bridge (WKScriptMessageHandler)

### Pattern: JavaScript → Swift

**JavaScript side:**

```javascript
// Check handler exists
if (window.webkit?.messageHandlers?.myHandler) {
  window.webkit.messageHandlers.myHandler.postMessage({
    action: 'doSomething',
    data: { key: 'value' }
  });
}
```

**Swift side (AppDelegate.swift or custom plugin):**

```swift
import WebKit

class MyMessageHandler: NSObject, WKScriptMessageHandler {
    weak var webView: WKWebView?
    
    func userContentController(_ userContentController: WKUserContentController, 
                                didReceive message: WKScriptMessage) {
        guard message.name == "myHandler" else { return }
        
        // Parse message body
        if let body = message.body as? [String: Any],
           let action = body["action"] as? String {
            
            switch action {
            case "doSomething":
                handleAction(data: body["data"] as? [String: Any])
            default:
                break
            }
        }
    }
    
    func handleAction(data: [String: Any]?) {
        // Process and respond
        let result = ["status": "success"]
        sendToJS(result)
    }
    
    func sendToJS(_ data: [String: Any]) {
        let json = try? JSONSerialization.data(withJSONObject: data)
        let jsonString = String(data: json!, encoding: .utf8)!
        let script = "window.dispatchEvent(new CustomEvent('nativeResponse', { detail: \(jsonString) }))"
        webView?.evaluateJavaScript(script, completionHandler: nil)
    }
}

// Register in AppDelegate
let handler = MyMessageHandler()
handler.webView = webView
webView.configuration.userContentController.add(handler, name: "myHandler")
```

**JavaScript listener:**

```javascript
window.addEventListener('nativeResponse', (event) => {
  console.log('Response from native:', event.detail);
});
```

---

### Pattern: Swift → JavaScript

**Swift code:**

```swift
let script = "window.myCallback({ success: true, message: 'Done' })"
webView.evaluateJavaScript(script) { (result, error) in
    if let error = error {
        print("JS execution error:", error)
    }
}
```

**JavaScript setup:**

```javascript
window.myCallback = function(data) {
  console.log('Native called JS:', data);
};
```

**Advanced (Promise-based):**

```javascript
// JavaScript: wrap in Promise
function callNative(action, data) {
  return new Promise((resolve, reject) => {
    const id = Math.random().toString(36);
    
    // Register one-time listener
    const listener = (event) => {
      if (event.detail.id === id) {
        window.removeEventListener('nativeResponse', listener);
        if (event.detail.error) {
          reject(event.detail.error);
        } else {
          resolve(event.detail.result);
        }
      }
    };
    window.addEventListener('nativeResponse', listener);
    
    // Send message
    window.webkit.messageHandlers.myHandler.postMessage({
      id,
      action,
      data
    });
    
    // Timeout
    setTimeout(() => {
      window.removeEventListener('nativeResponse', listener);
      reject(new Error('Native call timeout'));
    }, 5000);
  });
}

// Usage
try {
  const result = await callNative('getDeviceInfo', {});
  console.log(result);
} catch (error) {
  console.error(error);
}
```

---

## JavaScript Validation

### The Golden Rule

**ALWAYS validate injected JavaScript with `node --check` before deployment.**

**Why:**
- Unescaped quotes kill the entire page (silent failure)
- WKWebView doesn't show helpful syntax errors
- Sub-agents can introduce subtle syntax errors

**How:**

```bash
# Standalone file
node --check path/to/script.js

# Inline code
cat > /tmp/validate.js << 'EOF'
const myFunction = () => {
  console.log('font-family:'Theano Didot''); // BREAKS
};
EOF
node --check /tmp/validate.js
# SyntaxError: Unexpected identifier
```

**Common mistakes:**

```javascript
// BROKEN: nested quotes
const html = '<div style="font-family:'Arial'"></div>';

// FIXED: escape or use template literals
const html = `<div style="font-family:'Arial'"></div>`;

// BROKEN: string termination
const css = 'body { content: "It's broken"; }';

// FIXED: escape or use backticks
const css = `body { content: "It's working"; }`;
```

---

## Content Security Policy (CSP)

**Default WKWebView CSP is strict.** If loading remote content:

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self' https:; 
               script-src 'self' 'unsafe-inline' https:; 
               style-src 'self' 'unsafe-inline';">
```

**For Capacitor apps (local files):**

```json
// capacitor.config.json
{
  "server": {
    "allowNavigation": [
      "https://yourapi.com",
      "https://*.yourapi.com"
    ]
  }
}
```

---

## Safe Area Insets

**Handle notch and home indicator:**

```css
/* Safe area padding */
body {
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
  padding-left: env(safe-area-inset-left);
  padding-right: env(safe-area-inset-right);
}

/* Fixed header under notch */
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: calc(60px + env(safe-area-inset-top));
  padding-top: env(safe-area-inset-top);
}
```

**iOS 13+ required for `env()`.**

---

## Memory Management

**WKWebView doesn't auto-release memory like Safari.**

**Best practices:**

```javascript
// Clean up listeners on page unload
window.addEventListener('beforeunload', () => {
  // Remove all event listeners
  document.body.innerHTML = '';
  
  // Clear intervals/timeouts
  for (let i = 1; i < 99999; i++) {
    window.clearInterval(i);
    window.clearTimeout(i);
  }
});

// Use weak references for large objects
const cache = new WeakMap();
```

**Native side (Swift):**

```swift
// Clear cache on app launch
URLCache.shared.removeAllCachedResponses()
WKWebsiteDataStore.default().removeData(
    ofTypes: WKWebsiteDataStore.allWebsiteDataTypes(),
    modifiedSince: Date.distantPast,
    completionHandler: {}
)
```

---

## Debugging Tools

### Safari Web Inspector

1. Enable on device: Settings → Safari → Advanced → Web Inspector
2. Mac: Safari → Develop → [Your Device] → [Your App]
3. Full console, network, elements, debugger available

### Console Logging from Swift

```swift
let script = "console.log('Message from Swift:', '\(value)')"
webView.evaluateJavaScript(script)
```

### Network Requests

```javascript
// Intercept fetch for debugging
const originalFetch = window.fetch;
window.fetch = function(...args) {
  console.log('Fetch:', args[0]);
  return originalFetch.apply(this, args)
    .then(response => {
      console.log('Response:', response.status);
      return response;
    });
};
```

---

## Performance Tips

1. **Minimize bridge calls** — batch data instead of many small messages
2. **Use `requestAnimationFrame`** for smooth animations
3. **Lazy-load images** with `loading="lazy"`
4. **Debounce scroll/resize listeners** (WKWebView is slower than Safari)
5. **Avoid large DOM trees** (>1000 elements noticeable lag)

**Scroll performance:**

```css
.scrollable {
  -webkit-overflow-scrolling: touch; /* momentum scrolling */
  will-change: transform; /* GPU acceleration */
}
```

---

## Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| Page blank, no errors | JS syntax error | Validate with `node --check` |
| `!important` not working | Inline style | Use `<style>` tag |
| Fixed modal breaks on keyboard | `scrollEnabled: true` | Enable `interactiveKeyboard` |
| Handler not found | Not registered in Swift | Add to `userContentController` |
| Memory keeps growing | No cleanup | Add `beforeunload` handlers |
| Scroll not smooth | Missing CSS | Add `-webkit-overflow-scrolling` |

---

**This reference covers the most painful WKWebView quirks. When in doubt, validate JS first, then check keyboard config.**
