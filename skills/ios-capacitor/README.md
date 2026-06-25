# iOS/Capacitor Development Skill

Comprehensive skill for building production-grade Capacitor iOS apps. Encodes hard-won lessons from real bugs and provides battle-tested patterns for WKWebView, native bridges, and App Store compliance.

## What This Skill Covers

- **JavaScript validation** workflows (prevent syntax errors from breaking entire pages)
- **WKWebView keyboard handling** (interactive keyboard, scroll locking, CSS injection)
- **Native bridge patterns** (WKScriptMessageHandler, Apple Sign In)
- **Plugin management** (installation, verification, troubleshooting)
- **Capacitor configuration** (all iOS-specific settings with annotations)
- **App Store submission** (requirements, common rejections, response templates)
- **Build & deploy** workflows (Xcode, TestFlight, rsync patterns)
- **Native polish** (haptics, animations, micro-interactions, glassmorphism) — **proactively suggested**

## Quick Start

1. **Read SKILL.md first** — core workflow and patterns
2. **Reference files** in `references/` for deep dives
3. **Use `scripts/validate-js.sh`** before deploying JavaScript to WKWebView

## File Structure

```
ios-capacitor/
├── SKILL.md                              # Core workflow (imperative, concise)
├── README.md                             # This file
├── references/
│   ├── wkwebview-quirks.md               # Keyboard, scroll, JS bridge, CSS gotchas
│   ├── capacitor-config.md               # Full config reference with annotations
│   ├── app-store-checklist.md            # Submission requirements, rejections
│   ├── capacitor-api-reference.md        # Common Capacitor APIs summarized
│   └── native-polish.md                  # iOS polish: haptics, animations, micro-interactions
└── scripts/
    └── validate-js.sh                    # Batch JS validation tool
```

## Key Lessons Encoded

These are real bugs we hit — the skill prevents them from recurring:

### 1. JS Safety
- **ALWAYS validate JS with `node --check`** before deploying
- Single quotes inside single-quoted strings crash everything
- Use template literals for HTML/CSS in JavaScript
- Sub-agents can introduce syntax errors — validate their output

### 2. WKWebView Keyboard
- `scrollEnabled:true` + `position:fixed` modal = broken layout
- Root fix: `interactiveKeyboard: true` in capacitor.config.json
- CSS workaround: lock body scroll with injected `<style>` tag
- `!important` in `element.style.cssText` is silently ignored

### 3. Native Bridge
- Apple Sign In via `WKScriptMessageHandler` bridge pattern
- Don't assume plugins exist in binary — verify in Podfile
- After adding plugins: `npx cap sync ios` → `pod install` → rebuild

### 4. App Store
- Account deletion required (Guideline 5.1.1v)
- Demo account needed for review
- If rejected as "web wrapper": argue native functionality

## Usage Examples

### Validate JavaScript Before Deployment

```bash
# Single file
./scripts/validate-js.sh app.js

# Entire directory
./scripts/validate-js.sh src/

# Current directory
./scripts/validate-js.sh .
```

### Check WKWebView Keyboard Config

```json
// capacitor.config.json
{
  "ios": {
    "interactiveKeyboard": true,
    "scrollEnabled": false,
    "contentInset": "never"
  }
}
```

After changing config:
```bash
npx cap sync ios
# Then rebuild in Xcode (config changes require native rebuild)
```

### Implement Native Bridge (Apple Sign In)

**JavaScript:**
```javascript
if (window.webkit?.messageHandlers?.appleSignIn) {
  window.webkit.messageHandlers.appleSignIn.postMessage({
    action: 'authorize'
  });
}
```

**Swift (AppDelegate.swift):**
```swift
import AuthenticationServices

class AppleSignInHandler: NSObject, WKScriptMessageHandler {
    func userContentController(_ userContentController: WKUserContentController, 
                                didReceive message: WKScriptMessage) {
        // Handle Apple Sign In
        let provider = ASAuthorizationAppleIDProvider()
        let request = provider.createRequest()
        // ... (see references/wkwebview-quirks.md for full implementation)
    }
}
```

### Lock Body Scroll for Modal (Keyboard Fix)

```javascript
// Lock scroll
const scrollY = window.scrollY;
const style = document.createElement('style');
style.id = 'modal-lock';
style.textContent = `
  body.modal-open {
    position: fixed !important;
    top: -${scrollY}px;
    width: 100%;
  }
`;
document.head.appendChild(style);
document.body.classList.add('modal-open');

// Unlock and restore scroll position
document.body.classList.remove('modal-open');
document.getElementById('modal-lock')?.remove();
window.scrollTo(0, scrollY);
```

## When to Use This Skill

**Trigger phrases:**
- "Build Capacitor iOS app"
- "Fix WKWebView keyboard issue"
- "Validate JavaScript for WKWebView"
- "Implement Apple Sign In"
- "App Store submission checklist"
- "Capacitor config not working"
- "Position fixed broken on iOS"
- "Modal breaks when keyboard opens"
- "Plugin not found in Capacitor"

## Common Workflows

### New Project Setup
1. `npx cap add ios`
2. Configure `capacitor.config.json` (see `references/capacitor-config.md`)
3. `npx cap open ios`
4. Add usage descriptions to `Info.plist`
5. Configure signing in Xcode
6. Test on real device

### Adding a Plugin
1. `npm install @capacitor/plugin-name`
2. `npx cap sync ios`
3. `cd ios/App && pod install`
4. Rebuild in Xcode
5. Verify in Podfile: `cat ios/App/Podfile`

### Debugging Process
1. Safari Web Inspector (Develop → Simulator → Your App)
2. Check console for JavaScript errors
3. Validate all injected JS: `./scripts/validate-js.sh src/`
4. Check Xcode console for native errors
5. Test on real device (not just simulator)

### Pre-Submission Checklist
1. Account deletion implemented ✓
2. Demo account created ✓
3. Privacy policy published ✓
4. All app icons generated (13 sizes) ✓
5. Screenshots captured ✓
6. Usage descriptions in Info.plist ✓
7. No `server.url` in config ✓
8. All JS validated ✓
9. Tested on real device ✓

## Reference Priority

1. **Start with SKILL.md** — read this first every time
2. **Deep dive as needed:**
   - WKWebView issues → `references/wkwebview-quirks.md`
   - Config questions → `references/capacitor-config.md`
   - App Store prep → `references/app-store-checklist.md`
   - API usage → `references/capacitor-api-reference.md`
   - Polish suggestions → `references/native-polish.md` (**check for every new feature**)

## Testing the Skill

### Validate JS Script
```bash
# Make executable (if not already)
chmod +x scripts/validate-js.sh

# Test with valid JS
echo "console.log('Hello');" > /tmp/test.js
./scripts/validate-js.sh /tmp/test.js
# Should output: ✓ PASSED

# Test with invalid JS
echo "const x = 'broken';" > /tmp/test.js
./scripts/validate-js.sh /tmp/test.js
# Should output: ✗ FAILED
```

## Best Practices

1. **Always validate JS** before deploying to WKWebView
2. **Use template literals** for HTML/CSS in JavaScript
3. **Enable `interactiveKeyboard`** for keyboard-heavy apps
4. **Inject styles via `<style>` tags**, not inline styles
5. **Verify plugins in Podfile** before using them
6. **Rebuild Xcode** after config changes
7. **Test on real device** before TestFlight
8. **Provide demo account** for App Store review
9. **Proactively suggest polish** — haptics, animations, safe areas, glassmorphism
10. **Make it feel native** — don't just make it work, make it premium

## Troubleshooting

**Q: Page is blank, no errors in console**  
A: JavaScript syntax error in injected code. Validate with `node --check`.

**Q: Keyboard breaks modal layout**  
A: Enable `interactiveKeyboard: true` in config, rebuild Xcode.

**Q: Plugin not found**  
A: Check Podfile. If missing: `npx cap sync ios && pod install`, rebuild.

**Q: `!important` CSS not working**  
A: Don't use inline styles. Inject `<style>` tag instead.

**Q: OAuth redirect doesn't work**  
A: Add custom URL scheme to `Info.plist` → `CFBundleURLSchemes`.

**Q: TestFlight build caches aggressively**  
A: Delete app + reinstall (config cache clear doesn't work).

## Contributing

This skill is based on real bugs from SEZN (sezn.ae) development. If you hit new iOS/Capacitor bugs:

1. Document the bug in detail
2. Add solution to appropriate reference file
3. Update SKILL.md if it's a critical pattern
4. Test the fix thoroughly
5. Commit changes

## License

Production-ready. Use freely.

---

**Built with pain, documented for prevention. 🍎**
