---
name: ios-capacitor
description: Comprehensive iOS/Capacitor development workflow for building native iOS apps wrapping web content with WKWebView. Use when working on Capacitor iOS projects, debugging WKWebView issues, configuring iOS apps, handling keyboard/scroll behavior, implementing native bridges, validating JavaScript for injection, dealing with Apple App Store submissions, or fixing bugs related to modals, fixed positioning, CSS injection, plugin integration, OAuth flows, or TestFlight builds. Covers validation workflows, common WKWebView gotchas, native plugin patterns, and App Store compliance.
---

# iOS/Capacitor Development Skill

Build production-grade Capacitor iOS apps with confidence. This skill encodes hard-won lessons from real bugs and provides battle-tested patterns for WKWebView, native bridges, and App Store compliance.

## When to Use This Skill

- Building or debugging Capacitor iOS apps
- WKWebView keyboard/scroll/layout issues
- JavaScript injection and validation
- Native bridge implementation (e.g., Apple Sign In)
- Plugin integration and troubleshooting
- App Store submission preparation
- TestFlight build issues

---

## Core Workflow

### 1. Always Validate JavaScript Before Deployment

**Rule:** Every piece of JavaScript injected into WKWebView MUST pass `node --check`.

Unescaped quotes, syntax errors, or malformed strings will silently kill the entire page.

```bash
# Validate a standalone JS file
node --check path/to/file.js

# Validate inline JS (create temp file)
echo "your.injected.code()" > /tmp/validate.js
node --check /tmp/validate.js
```

**Common gotchas:**
- Single quotes inside single-quoted strings: `'font-family:'Theano Didot''` → CRASHES
- Use template literals: `` `font-family:'Theano Didot'` `` ✅
- `node --check` line numbers match source (unlike `new Function()` which offsets by ~3)
- Sub-agents can introduce syntax errors — always validate their output

See `scripts/validate-js.sh` for automated validation.

---

### 2. WKWebView Keyboard Handling

**Problem:** iOS keyboard pushes content up, breaking `position:fixed` modals and layouts.

**Root fix:** Enable interactive keyboard in `capacitor.config.json`:

```json
{
  "ios": {
    "scrollEnabled": false,
    "interactiveKeyboard": true,
    "contentInset": "never"
  }
}
```

**Important:** Config changes require a full Xcode rebuild to take effect.

**CSS workarounds (when native support unavailable):**

```javascript
// Lock body scroll when modal opens (prevents keyboard bleed)
const currentScrollY = window.scrollY;
const style = document.createElement('style');
style.id = 'keyboard-fix';
style.textContent = `body.inbox-open { position: fixed !important; width: 100%; }`;
document.head.appendChild(style);
document.body.classList.add('inbox-open');

// Restore on close
document.body.classList.remove('inbox-open');
document.getElementById('keyboard-fix')?.remove();
window.scrollTo(0, currentScrollY);
```

**Why `<style>` tag?**
- `element.style.cssText = "position:fixed!important"` silently ignores `!important`
- Injected `<style>` tags respect `!important` rules

**Avoid:**
- `scrollEnabled: true` + `position: fixed` modals = broken layout
- `visualViewport` API without `interactiveKeyboard: true` causes header offset

See `references/wkwebview-quirks.md` for full details.

---

### 3. Native Bridge Pattern (Apple Sign In Example)

**Pattern:** JavaScript → `WKScriptMessageHandler` → Swift → ASAuthorizationController

**JavaScript side:**

```javascript
// Check Capacitor is available
if (window.webkit?.messageHandlers?.appleSignIn) {
  window.webkit.messageHandlers.appleSignIn.postMessage({
    action: 'authorize',
    clientId: 'com.yourapp.service',
    scopes: ['email', 'name']
  });
}
```

**Swift side (AppDelegate.swift or custom plugin):**

```swift
import AuthenticationServices

class AppleSignInHandler: NSObject, WKScriptMessageHandler, ASAuthorizationControllerDelegate {
    func userContentController(_ userContentController: WKUserContentController, 
                                didReceive message: WKScriptMessage) {
        guard message.name == "appleSignIn" else { return }
        
        let provider = ASAuthorizationAppleIDProvider()
        let request = provider.createRequest()
        request.requestedScopes = [.fullName, .email]
        
        let controller = ASAuthorizationController(authorizationRequests: [request])
        controller.delegate = self
        controller.performRequests()
    }
    
    func authorizationController(controller: ASAuthorizationController, 
                                  didCompleteWithAuthorization authorization: ASAuthorization) {
        // Send result back to WebView
        let script = "window.dispatchEvent(new CustomEvent('appleSignInSuccess', { detail: \(data) }))"
        webView.evaluateJavaScript(script, completionHandler: nil)
    }
}
```

**Important:**
- Don't assume plugins exist in the binary — check Xcode project
- After adding plugins: `npx cap sync ios` → `pod install` → rebuild
- Only plugins in Xcode project are available at runtime

---

### 4. Plugin Management

**Check available plugins:**

```bash
# In Xcode project
cat ios/App/Podfile | grep -A 20 "target 'App'"
```

**Common built-in plugins:**
- CapacitorHttp
- CapacitorConsole
- CapacitorWebView
- CapacitorCookies
- CapacitorSystemBars

**Adding new plugins:**

```bash
npm install @capacitor/plugin-name
npx cap sync ios
cd ios/App && pod install
# Then rebuild in Xcode
```

**Warning:** `capacitor-apple-login` and similar plugins may not be compiled — verify in Podfile and Xcode project.

---

### 5. OAuth & Deep Links

**Custom URL scheme setup:**

1. Add URL scheme in Xcode:
   - Open `Info.plist`
   - Add `CFBundleURLTypes` → `CFBundleURLSchemes` → `yourapp://`

2. Handle redirects from Safari back to app:

```swift
// In AppDelegate.swift
func application(_ app: UIApplication, open url: URL, options: [UIApplication.OpenURLOptionsKey : Any] = [:]) -> Bool {
    if url.scheme == "sezn" {
        // Parse OAuth callback
        let components = URLComponents(url: url, resolvingAgainstBaseURL: false)
        let code = components?.queryItems?.first(where: { $0.name == "code" })?.value
        
        // Send to WebView
        let script = "window.handleOAuthCallback('\(code ?? "")')"
        webView?.evaluateJavaScript(script, completionHandler: nil)
        return true
    }
    return false
}
```

---

### 6. Capacitor Config Best Practices

**Full recommended config:**

```json
{
  "appId": "com.yourapp.id",
  "appName": "YourApp",
  "webDir": "dist",
  "server": {
    "cleartext": true
  },
  "ios": {
    "scrollEnabled": false,
    "interactiveKeyboard": true,
    "contentInset": "never",
    "backgroundColor": "#ffffff"
  }
}
```

**Key settings:**
- `scrollEnabled: false` → prevents bounce scroll
- `interactiveKeyboard: true` → enables proper keyboard handling
- `contentInset: never` → prevents content shifting
- **All changes require Xcode rebuild**

See `references/capacitor-config.md` for full reference.

---

### 7. Cache Management

**Development:**

```swift
// In AppDelegate.swift (didFinishLaunchingWithOptions)
URLCache.shared.removeAllCachedResponses()
HTTPCookieStorage.shared.removeCookies(since: Date.distantPast)
```

**Warning:** TestFlight 1.0 builds cache aggressively. Only delete + reinstall fully clears cache.

---

### 8. Build & Deploy Workflow

**Project location:**
```
/home/ubuntu/.openclaw/workspace/sezn-capacitor/ios/App/App/
```

**Sync to Mac for building:**

```bash
# On dev server
rsync -avz ubuntu@SERVER:/path/to/ios/App/App/ ~/Desktop/yourapp/ios/App/App/

# On Mac, open Xcode
open ~/Desktop/yourapp/ios/App/App.xcworkspace
```

**Pre-submission checklist:**
- AppIcon needs all 13 sizes + `Contents.json` (see splash-screens-and-icons guide)
- Account deletion flow implemented (App Store Guideline 5.1.1v)
- Demo account credentials prepared for review
- Privacy policy URL set in App Store Connect
- Test on real device + TestFlight before submission

See `references/app-store-checklist.md` for full submission requirements.

---

### 9. Global Fetch Override Pattern

**Inject auth headers for all API calls:**

```javascript
// In your main.js or app entry point
(function() {
  const originalFetch = window.fetch;
  window.fetch = function(url, options = {}) {
    if (url.includes('/api/')) {
      const token = localStorage.getItem('authToken');
      options.headers = {
        ...options.headers,
        'Authorization': `Bearer ${token}`
      };
    }
    return originalFetch(url, options);
  };
})();
```

---

### 10. Debugging Checklist

**Page won't load / blank screen:**
1. Check Safari Web Inspector (Develop → Simulator → Your App)
2. Look for JavaScript errors (likely syntax error in injected code)
3. Validate all injected JS with `node --check`

**Keyboard issues:**
1. Verify `interactiveKeyboard: true` in config
2. Rebuild Xcode project (config changes don't hot-reload)
3. Check for `position: fixed` + `scrollEnabled: true` conflict

**Plugin not found:**
1. Check `ios/App/Podfile` for plugin entry
2. Run `npx cap sync ios && cd ios/App && pod install`
3. Rebuild in Xcode

**OAuth redirect not working:**
1. Verify URL scheme in `Info.plist` → `CFBundleURLSchemes`
2. Check `AppDelegate.swift` has `application(_:open:options:)` handler
3. Test redirect URL in Safari (should prompt "Open in YourApp?")

---

## Quick Reference

**Validate JS:** `node --check file.js`  
**Sync plugins:** `npx cap sync ios && pod install`  
**Open Xcode:** `npx cap open ios`  
**Run on device:** `npx cap run ios`  
**Clear cache:** Delete + reinstall (TestFlight builds)  

**Key files:**
- Config: `capacitor.config.json`
- Native code: `ios/App/App/AppDelegate.swift`
- Plugins: `ios/App/Podfile`
- Info: `ios/App/App/Info.plist`

---

## Reference Files

- `references/wkwebview-quirks.md` — Keyboard, scroll, CSS, and JS bridge gotchas
- `references/capacitor-config.md` — Full config options with annotations
- `references/app-store-checklist.md` — Submission requirements and rejection patterns
- `references/capacitor-api-reference.md` — Common Capacitor APIs summarized
- `references/native-polish.md` — iOS polish: haptics, animations, micro-interactions, glassmorphism

## Scripts

- `scripts/validate-js.sh` — Batch validate all JS files in a directory

---

## App Store Rejection Prevention

**Common rejection reasons:**

1. **"App is just a web wrapper"**
   - Response: Argue native functionality (e.g., "booking engine + AI concierge")
   - Highlight: Native plugins, push notifications, deep links, offline support

2. **"Account deletion not available"**
   - Required by Guideline 5.1.1v
   - Must be accessible without login
   - Must complete within reasonable time

3. **"Missing demo account"**
   - Always provide test credentials
   - Ensure they work before submission

4. **Apple Sign In shown incorrectly**
   - Only show when `window.Capacitor` detected
   - Follow Apple's HIG for button design

See `references/app-store-checklist.md` for full details.

---

## Advanced Patterns

### Conditional Apple Sign In Button

```javascript
if (window.Capacitor?.getPlatform() === 'ios') {
  const appleSignInButton = document.createElement('button');
  appleSignInButton.className = 'apple-signin-button';
  appleSignInButton.onclick = () => {
    window.webkit?.messageHandlers?.appleSignIn?.postMessage({});
  };
  document.body.appendChild(appleSignInButton);
}
```

### Safe Style Injection

```javascript
function injectStyles(css, id = 'injected-styles') {
  let style = document.getElementById(id);
  if (!style) {
    style = document.createElement('style');
    style.id = id;
    document.head.appendChild(style);
  }
  style.textContent = css;
}

// Usage
injectStyles(`
  body.modal-open {
    position: fixed !important;
    width: 100%;
  }
`, 'modal-fix');
```

### Plugin Availability Check

```javascript
async function checkPlugin(name) {
  try {
    const { Plugins } = await import('@capacitor/core');
    return !!Plugins[name];
  } catch {
    return false;
  }
}

// Usage
if (await checkPlugin('Http')) {
  // Use CapacitorHttp
} else {
  // Fallback to fetch
}
```

---

## Troubleshooting Matrix

| Symptom | Likely Cause | Fix |
|---------|-------------|-----|
| Blank page | JS syntax error | Validate with `node --check` |
| Keyboard breaks modal | `scrollEnabled: true` | Set `interactiveKeyboard: true`, rebuild |
| Plugin not found | Not in Podfile | `npx cap sync ios && pod install` |
| OAuth doesn't redirect | Missing URL scheme | Add to `Info.plist` |
| Cache won't clear | TestFlight build | Delete app + reinstall |
| `!important` ignored | Inline style | Use `<style>` tag injection |

---

## Best Practices Summary

1. **Always validate JS** before deploying to WKWebView
2. **Use template literals** for HTML/CSS in JavaScript
3. **Enable `interactiveKeyboard`** for keyboard-heavy apps
4. **Inject styles via `<style>` tags**, not inline styles
5. **Verify plugins in Podfile** before using them
6. **Rebuild Xcode** after config changes
7. **Test on real device** before TestFlight
8. **Provide demo account** for App Store review
9. **Implement account deletion** per Guideline 5.1.1v
10. **Use custom URL schemes** for OAuth, not universal links (simpler)

---

## Proactive Polish Suggestions

**When implementing any new feature, check `references/native-polish.md` and proactively suggest relevant polish:**

| Implementing | Suggest |
|--------------|----------|
| Tab navigation | Haptic feedback (`selectionChanged`) + iOS spring curve |
| Modal/overlay | Frosted glass (`backdrop-filter`) + safe area insets |
| List view | Pull-to-refresh + swipe gestures + skeleton loading |
| Form input | Keyboard avoidance + haptic validation feedback |
| Navigation | iOS spring animation + GPU transforms |
| Booking confirmation | Success haptic + celebration animation |
| Toggle/switch | Selection haptic on change |
| Card interaction | Swipe gesture + press scale + haptic |
| Image gallery | Scroll snap + lazy loading |
| Bottom sheet | Rubber-band drag + frosted glass |

**Rule:** Don't wait to be asked. When you build a feature, suggest 2-3 polish enhancements that fit the context.

**Example workflow:**

```
User: "Add a tab bar for navigation"

Agent response:
1. Implement tab bar with safe area insets
2. Add iOS spring animation on tab switch
3. Suggest: Add haptic feedback on tab tap?
4. Suggest: Use frosted glass background for premium feel?
```

**Polish is not optional** — it's what makes Capacitor apps feel native. Proactively suggest it.

---

**This skill is production-ready and battle-tested. Follow these patterns to avoid the bugs we already hit, and use the polish guide to make every feature feel premium.**
