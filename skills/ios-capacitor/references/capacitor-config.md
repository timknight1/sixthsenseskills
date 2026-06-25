# Capacitor Configuration Reference

Complete reference for `capacitor.config.json` with iOS-specific settings, annotations, and battle-tested values.

---

## Base Structure

```json
{
  "appId": "com.yourcompany.appname",
  "appName": "YourApp",
  "webDir": "dist",
  "bundledWebRuntime": false,
  "server": { /* ... */ },
  "ios": { /* ... */ },
  "plugins": { /* ... */ }
}
```

---

## Core Settings

### `appId`

**Type:** `string`  
**Required:** Yes  
**Format:** Reverse domain notation (e.g., `com.example.myapp`)

**Rules:**
- Must match Bundle Identifier in Xcode
- Cannot be changed after App Store submission
- Use lowercase, no spaces, no special chars except dots

**Example:**
```json
{
  "appId": "ae.sezn.concierge"
}
```

---

### `appName`

**Type:** `string`  
**Required:** Yes

**Rules:**
- Displayed under app icon (can differ from App Store name)
- Can be changed anytime (config change only, no code)
- Keep short (iOS truncates at ~12 chars)

**Example:**
```json
{
  "appName": "SEZN"
}
```

---

### `webDir`

**Type:** `string`  
**Default:** `www`

Path to compiled web assets (relative to project root).

**Common values:**
- `dist` (Vite, Webpack)
- `build` (Create React App)
- `www` (Ionic)
- `out` (Next.js)

**Example:**
```json
{
  "webDir": "dist"
}
```

**Note:** Run `npx cap sync` after changing to copy files to native projects.

---

### `bundledWebRuntime`

**Type:** `boolean`  
**Default:** `false`

**Deprecated in Capacitor 3+.** Always `false`.

---

## Server Configuration

```json
{
  "server": {
    "url": "http://localhost:3000",
    "cleartext": true,
    "allowNavigation": [
      "https://yourapi.com",
      "https://*.yourapi.com"
    ],
    "androidScheme": "https",
    "iosScheme": "capacitor"
  }
}
```

---

### `server.url`

**Type:** `string`  
**Use case:** Local development only

**Example:**
```json
{
  "server": {
    "url": "http://192.168.1.100:3000"
  }
}
```

**Warning:** 
- **DO NOT ship to production with this set**
- Remove before building for App Store
- Used for live-reload during development

---

### `server.cleartext`

**Type:** `boolean`  
**Default:** `false`

Allow HTTP (non-HTTPS) connections.

**When to enable:**
- Local development with `server.url`
- Testing with HTTP APIs (not recommended)

**Production:** Always `false` (or omit).

---

### `server.allowNavigation`

**Type:** `string[]`

Whitelist external URLs for navigation.

**Example:**
```json
{
  "server": {
    "allowNavigation": [
      "https://api.yourapp.com",
      "https://*.stripe.com",
      "https://accounts.google.com"
    ]
  }
}
```

**Wildcards:** `*` matches any subdomain.

**Use case:** OAuth redirects, external links, API calls.

---

### `server.iosScheme`

**Type:** `string`  
**Default:** `capacitor`  
**Options:** `capacitor`, `ionic`, `http`, `https`

**Recommended:** `capacitor` (default)

**When to change:**
- `ionic` for legacy Ionic apps
- `https` for specific web compatibility needs (rare)

**Example:**
```json
{
  "server": {
    "iosScheme": "capacitor"
  }
}
```

---

## iOS-Specific Settings

```json
{
  "ios": {
    "contentInset": "never",
    "scrollEnabled": false,
    "interactiveKeyboard": true,
    "backgroundColor": "#ffffff",
    "allowsLinkPreview": false,
    "overrideUserAgent": "MyApp/1.0",
    "appendUserAgent": "MyApp/1.0",
    "scheme": "myapp",
    "path": "ios/App"
  }
}
```

---

### `ios.contentInset`

**Type:** `string`  
**Default:** `automatic`  
**Options:** `never`, `automatic`, `scrollableAxes`

**Recommended:** `never`

**Effect:**
- `never` → WKWebView fills entire space (no automatic padding)
- `automatic` → iOS adds padding based on safe area
- `scrollableAxes` → Padding only on scrollable axes

**Example:**
```json
{
  "ios": {
    "contentInset": "never"
  }
}
```

**Best with:** CSS safe-area-inset variables for manual control.

---

### `ios.scrollEnabled`

**Type:** `boolean`  
**Default:** `true`

**Recommended:** `false` for most apps

**Effect:**
- `false` → Disables elastic "bounce" scroll at edges
- `true` → Native iOS bounce scroll (can conflict with web scroll)

**Example:**
```json
{
  "ios": {
    "scrollEnabled": false
  }
}
```

**Warning:** If `false`, ensure web content handles all scrolling (overflow CSS).

---

### `ios.interactiveKeyboard` ⭐

**Type:** `boolean`  
**Default:** `false`

**Recommended:** `true` for keyboard-heavy apps

**Effect:**
- `true` → Keyboard slides over content (doesn't resize viewport)
- `false` → Keyboard pushes content up (breaks `position: fixed`)

**Example:**
```json
{
  "ios": {
    "interactiveKeyboard": true
  }
}
```

**Critical for:**
- Modals with `position: fixed`
- Chat interfaces
- Forms with sticky headers/footers

**See:** `references/wkwebview-quirks.md` for full keyboard handling guide.

---

### `ios.backgroundColor`

**Type:** `string` (hex color)  
**Default:** `#ffffff`

Background color shown before web content loads.

**Example:**
```json
{
  "ios": {
    "backgroundColor": "#000000"
  }
}
```

**Tip:** Match your app's splash screen or theme color for smooth transition.

---

### `ios.allowsLinkPreview`

**Type:** `boolean`  
**Default:** `true`

Enable/disable 3D Touch link preview.

**Example:**
```json
{
  "ios": {
    "allowsLinkPreview": false
  }
}
```

**Use case:** Disable if your app handles links programmatically.

---

### `ios.overrideUserAgent`

**Type:** `string`

Completely replace WKWebView's user agent.

**Example:**
```json
{
  "ios": {
    "overrideUserAgent": "MyApp/1.0 (iOS)"
  }
}
```

**Warning:** Breaks most server-side detection. Use `appendUserAgent` instead.

---

### `ios.appendUserAgent`

**Type:** `string`

Append custom string to default user agent.

**Example:**
```json
{
  "ios": {
    "appendUserAgent": "SEZN/1.0"
  }
}
```

**Result:**
```
Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 SEZN/1.0
```

**Use case:** Server-side app detection without breaking web compatibility.

---

### `ios.scheme`

**Type:** `string`

Custom URL scheme for deep links (e.g., `myapp://path`).

**Example:**
```json
{
  "ios": {
    "scheme": "sezn"
  }
}
```

**Also requires:** `Info.plist` entry (see below).

**Used for:** OAuth redirects, universal links, deep linking.

---

### `ios.path`

**Type:** `string`  
**Default:** `ios/App`

Path to iOS native project (rarely changed).

---

## Plugin Configuration

```json
{
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 0,
      "launchAutoHide": true,
      "backgroundColor": "#ffffffff",
      "androidSplashResourceName": "splash",
      "androidScaleType": "CENTER_CROP",
      "showSpinner": false,
      "androidSpinnerStyle": "large",
      "iosSpinnerStyle": "small",
      "spinnerColor": "#999999",
      "splashFullScreen": true,
      "splashImmersive": true
    },
    "Keyboard": {
      "resize": "native",
      "style": "dark",
      "resizeOnFullScreen": true
    },
    "StatusBar": {
      "style": "dark",
      "backgroundColor": "#000000"
    }
  }
}
```

### SplashScreen

**Key settings:**

```json
{
  "SplashScreen": {
    "launchShowDuration": 0,        // Auto-hide immediately
    "launchAutoHide": true,          // Don't wait for JS
    "backgroundColor": "#ffffff",    // Match app background
    "showSpinner": false             // Disable loading spinner
  }
}
```

**Manual control:**

```javascript
import { SplashScreen } from '@capacitor/splash-screen';

// Hide manually
await SplashScreen.hide();

// Show again
await SplashScreen.show({
  autoHide: false,
  showDuration: 3000
});
```

---

### Keyboard

**Key settings:**

```json
{
  "Keyboard": {
    "resize": "native",           // vs "body", "ionic", "none"
    "style": "dark",              // vs "light"
    "resizeOnFullScreen": true
  }
}
```

**Options for `resize`:**
- `native` — Let iOS handle (recommended with `interactiveKeyboard: true`)
- `body` — Resize body element
- `ionic` — Ionic-specific handling
- `none` — No automatic handling

**JavaScript API:**

```javascript
import { Keyboard } from '@capacitor/keyboard';

// Listen for keyboard events
Keyboard.addListener('keyboardWillShow', (info) => {
  console.log('Keyboard height:', info.keyboardHeight);
});

// Hide keyboard
Keyboard.hide();
```

---

### StatusBar

**Key settings:**

```json
{
  "StatusBar": {
    "style": "dark",               // "light", "dark"
    "backgroundColor": "#000000"   // Android only
  }
}
```

**JavaScript API:**

```javascript
import { StatusBar, Style } from '@capacitor/status-bar';

// Change style
await StatusBar.setStyle({ style: Style.Dark });

// Hide/show
await StatusBar.hide();
await StatusBar.show();

// Overlay (transparent background)
await StatusBar.setOverlaysWebView({ overlay: true });
```

---

## Complete Production Config Example

```json
{
  "appId": "ae.sezn.concierge",
  "appName": "SEZN",
  "webDir": "dist",
  "server": {
    "allowNavigation": [
      "https://api.sezn.ae",
      "https://*.sezn.ae",
      "https://accounts.google.com"
    ],
    "iosScheme": "capacitor"
  },
  "ios": {
    "contentInset": "never",
    "scrollEnabled": false,
    "interactiveKeyboard": true,
    "backgroundColor": "#000000",
    "allowsLinkPreview": false,
    "appendUserAgent": "SEZN/1.0",
    "scheme": "sezn"
  },
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 0,
      "launchAutoHide": true,
      "backgroundColor": "#000000",
      "showSpinner": false
    },
    "Keyboard": {
      "resize": "native",
      "style": "dark"
    },
    "StatusBar": {
      "style": "light"
    }
  }
}
```

---

## Info.plist Integration

Some settings require manual `Info.plist` entries:

### Custom URL Scheme

**Config:**
```json
{
  "ios": {
    "scheme": "sezn"
  }
}
```

**Info.plist:**
```xml
<key>CFBundleURLTypes</key>
<array>
  <dict>
    <key>CFBundleURLName</key>
    <string>ae.sezn.concierge</string>
    <key>CFBundleURLSchemes</key>
    <array>
      <string>sezn</string>
    </array>
  </dict>
</array>
```

---

### Camera Permission

```xml
<key>NSCameraUsageDescription</key>
<string>This app needs camera access to take photos</string>
```

---

### Location Permission

```xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>This app needs location access to show nearby services</string>
```

**See:** [Apple's Cocoa Keys](https://developer.apple.com/library/archive/documentation/General/Reference/InfoPlistKeyReference/Articles/CocoaKeys.html) for full list.

---

## Config Change Checklist

After modifying `capacitor.config.json`:

1. **Sync native projects:**
   ```bash
   npx cap sync ios
   ```

2. **Rebuild in Xcode:**
   - Config changes don't hot-reload
   - Full rebuild required for changes to take effect

3. **Test on real device:**
   - Simulator doesn't catch all issues (keyboard, camera, etc.)

4. **Verify in production build:**
   - TestFlight build may behave differently than debug

---

## Common Mistakes

| Issue | Cause | Fix |
|-------|-------|-----|
| Config ignored | Forgot to rebuild | Full Xcode rebuild required |
| `server.url` in production | Forgot to remove | Delete before App Store build |
| Keyboard still breaks modals | `interactiveKeyboard` not enabled | Set `true` + rebuild |
| Safe area padding wrong | `contentInset: automatic` | Use `never` + CSS `env()` |
| Scheme doesn't work | Missing `Info.plist` entry | Add `CFBundleURLSchemes` |

---

## Environment-Specific Configs

**Development:**

```json
{
  "server": {
    "url": "http://localhost:3000",
    "cleartext": true
  }
}
```

**Production:**

```json
{
  "server": {
    "allowNavigation": [
      "https://api.yourapp.com"
    ]
  }
}
```

**Switching:**
- Use environment variables with build scripts
- Or maintain separate config files: `capacitor.config.dev.json`, `capacitor.config.prod.json`
- Copy appropriate file to `capacitor.config.json` before build

---

**This config reference is comprehensive. When changing settings, always rebuild Xcode project and test on device.**
