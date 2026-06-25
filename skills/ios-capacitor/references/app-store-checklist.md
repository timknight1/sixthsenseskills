# App Store Submission Checklist

Complete guide to iOS App Store submission requirements, common rejection reasons, and how to avoid them.

---

## Pre-Submission Requirements

### 1. Account Deletion (Guideline 5.1.1v) ⭐

**Required since June 2022** for apps with account creation.

**Requirements:**
- Must be accessible **without logging in** (or provide demo account)
- Must complete deletion within **30 days** (can be immediate)
- Must explain what data is deleted and what's retained (legal requirements)

**Implementation:**

```javascript
// In your app (accessible from settings or login screen)
async function requestAccountDeletion() {
  if (confirm('Are you sure? This will permanently delete your account and all data.')) {
    await fetch('/api/account/delete', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    // Show confirmation
    alert('Your account deletion request has been submitted. You will receive confirmation within 24 hours.');
    
    // Sign out
    localStorage.clear();
    window.location.href = '/';
  }
}
```

**Backend requirements:**
- Endpoint: `POST /api/account/delete`
- Must soft-delete or hard-delete user data
- Send confirmation email
- Handle data retention requirements (e.g., legal holds, financial records)

**Review tip:** Provide step-by-step deletion instructions in App Review notes.

---

### 2. Demo Account (Guideline 2.1)

**Required if:**
- App requires login
- Content varies by user type (admin, premium, etc.)
- Features are region-locked

**What to provide:**
```
Demo Account:
Username: demo@yourapp.com
Password: Demo2024!

Notes:
- Account has premium features enabled
- Pre-loaded with sample bookings
- Located in Dubai, UAE for region-specific content
```

**Best practices:**
- Create dedicated demo account (not your personal account)
- Enable all premium features
- Pre-populate with realistic data
- Never expire or lock the account
- Test it yourself before submission

---

### 3. Privacy Policy URL

**Required for all apps.**

**Where to set:** App Store Connect → App Information → Privacy Policy URL

**Must include:**
- What data you collect (email, name, location, etc.)
- How data is used (authentication, analytics, personalization)
- Third-party services (Stripe, Google Analytics, Firebase, etc.)
- Data retention policy
- User rights (access, deletion, export)
- Contact information

**Example (minimal):**
```
Privacy Policy

Last updated: [DATE]

We collect:
- Email address (for authentication)
- Name (for personalization)
- Location (to show nearby services)

We use your data to:
- Provide concierge services
- Process bookings
- Send notifications

We share data with:
- Stripe (payment processing)
- Google Maps (location services)

You can request data deletion by contacting support@yourapp.com.

Contact: support@yourapp.com
```

**Host at:** `https://yourapp.com/privacy` (must be HTTPS, publicly accessible).

---

### 4. App Icons (all sizes)

**Required sizes for iOS:**
- 1024×1024 (App Store)
- 180×180 (iPhone Pro, Plus)
- 167×167 (iPad Pro)
- 152×152 (iPad, iPad mini)
- 120×120 (iPhone, iPod)
- 87×87 (iPhone 6s, 7, 8, SE)
- 80×80 (iPad, iPad mini)
- 76×76 (iPad)
- 58×58 (iPhone, iPad)
- 40×40 (iPad, iPad mini)
- 29×29 (Settings)
- 20×20 (Notifications)

**Generate with:**
```bash
npx @capacitor/assets generate --ios
```

**Requirements:**
- No transparency
- No rounded corners (iOS adds them)
- Square (1:1 aspect ratio)
- PNG format
- No text that's hard to read at small sizes

**Location:** `ios/App/App/Assets.xcassets/AppIcon.appiconset/`

**Contents.json required:**
```json
{
  "images": [
    {
      "filename": "AppIcon-1024x1024@1x.png",
      "idiom": "ios-marketing",
      "scale": "1x",
      "size": "1024x1024"
    },
    // ... all other sizes
  ],
  "info": {
    "author": "xcode",
    "version": 1
  }
}
```

---

### 5. Screenshots (App Store Connect)

**Required:**
- 6.7" Display (iPhone 14 Pro Max, 15 Pro Max): 1290×2796
- 6.5" Display (iPhone 11 Pro Max, XS Max): 1242×2688
- 5.5" Display (iPhone 8 Plus): 1242×2208

**Optional but recommended:**
- iPad Pro (12.9"): 2048×2732
- iPad Pro (11"): 1668×2388

**Requirements:**
- 3-10 screenshots per device size
- Status bar must show signal, Wi-Fi, battery (or hide it)
- No placeholder content ("Lorem ipsum")
- Must represent actual app functionality
- Can add overlays/text for marketing

**Tools:**
- Xcode Simulator → Cmd+S (screenshot)
- Third-party: [Shotbot](https://app.shotbot.io/), [AppLaunchpad](https://theapplaunchpad.com/)

---

### 6. App Description & Keywords

**App Name:**
- Max 30 characters
- Can differ from bundle name
- Cannot include pricing, promotions, or emoji (well, sometimes Apple allows emoji)

**Subtitle:**
- Max 30 characters
- Short pitch (e.g., "Luxury Concierge Service")

**Description:**
- Max 4000 characters
- First 3 lines visible without "more" — make them count
- List key features
- Include search keywords naturally (not keyword stuffing)

**Keywords:**
- Max 100 characters (comma-separated)
- No spaces after commas
- Singular/plural not needed (Apple auto-expands)
- Avoid brand names (unless yours)
- Use App Store Connect's search suggestions

**Example keywords:**
```
concierge,luxury,booking,reservation,hotel,travel,vip,assistant,ai,dubai
```

---

## Common Rejection Reasons & Fixes

### 1. "Your app is a web wrapper" (Guideline 4.2)

**Rejection message:**
> "Your app provides a limited user experience as it is not sufficiently different from a mobile browsing experience."

**How to avoid:**
- Highlight **native functionality** in App Review notes:
  - Push notifications
  - Deep links / custom URL schemes
  - Native plugins (camera, location, contacts)
  - Offline support
  - Background processing
  - Apple Sign In
  
**Response template:**
```
Our app is NOT a web wrapper. It provides native iOS functionality including:

1. Native booking engine with offline support
2. Push notifications for booking confirmations
3. AI-powered concierge (native speech recognition)
4. Deep linking for shared bookings
5. Native payment processing via Apple Pay
6. Location-based service recommendations

The web view is used ONLY for the booking interface, which requires real-time availability data. All other features are native.
```

**Proactive measures:**
- Add at least 2-3 native features before submission
- Don't make it look like a browser (no URL bar, no generic chrome)
- Use native navigation patterns (tab bar, nav bar)

---

### 2. "Account deletion not available" (Guideline 5.1.1v)

**Rejection message:**
> "Your app enables account creation but does not provide an option to initiate account deletion."

**Fix:**
- Implement account deletion (see section 1 above)
- Make it accessible without logging in (link on login screen)
- Or provide demo account with deletion shown in settings

**Response:**
```
Account deletion is available in Settings → Account → Delete Account.

To test:
1. Log in with demo account (demo@yourapp.com / Demo2024!)
2. Navigate to Settings
3. Tap "Delete Account"
4. Confirm deletion

Users will receive email confirmation within 24 hours. Deletion completes within 7 days per our Privacy Policy.
```

---

### 3. "Demo account doesn't work" (Guideline 2.1)

**Rejection message:**
> "We were unable to sign in with the demo account credentials provided."

**Common causes:**
- Password expired
- Account locked
- Server down during review
- Wrong credentials in notes

**Fix:**
- Test demo account yourself before submission
- Use a password manager to copy exact credentials
- Set account to never expire
- Monitor server uptime during review window

**Response:**
```
We apologize for the inconvenience. The demo account has been reset and tested.

Updated credentials:
Email: demo@yourapp.com
Password: Demo2024!

The account is now active and will not expire. Please try again.

If you continue to experience issues, please let us know and we will provide an alternative account.
```

---

### 4. "Apple Sign In not implemented" (Guideline 4.8)

**Triggered when:** App offers Google, Facebook, or other third-party auth.

**Requirement:** Must also offer Apple Sign In.

**Implementation:**

```javascript
// Show Apple Sign In button only on iOS
if (window.Capacitor?.getPlatform() === 'ios') {
  const button = document.createElement('button');
  button.className = 'apple-signin-button';
  button.innerHTML = '🍎 Sign in with Apple';
  button.onclick = async () => {
    if (window.webkit?.messageHandlers?.appleSignIn) {
      window.webkit.messageHandlers.appleSignIn.postMessage({});
    }
  };
  document.querySelector('.auth-buttons').appendChild(button);
}
```

**Native implementation:** See `references/wkwebview-quirks.md` for full `WKScriptMessageHandler` pattern.

**Design guidelines:**
- Use Apple's official button design
- Same visual weight as other social auth buttons
- Positioned at same level (top, bottom, or middle of list)

---

### 5. "Missing usage descriptions" (Guideline 5.1.1)

**Rejection message:**
> "Your app's Info.plist file should contain a NSCameraUsageDescription key with a user-facing purpose string."

**Fix:** Add to `ios/App/App/Info.plist`:

```xml
<key>NSCameraUsageDescription</key>
<string>We need camera access to upload profile photos and scan documents</string>

<key>NSPhotoLibraryUsageDescription</key>
<string>We need photo library access to select images for your profile</string>

<key>NSLocationWhenInUseUsageDescription</key>
<string>We need your location to show nearby concierge services</string>

<key>NSMicrophoneUsageDescription</key>
<string>We need microphone access for voice commands to the AI concierge</string>

<key>NSContactsUsageDescription</key>
<string>We need contacts access to invite friends to bookings</string>
```

**Rule:** If you use a Capacitor plugin that requests permission, add the description.

**Reference:** [Apple's Cocoa Keys](https://developer.apple.com/library/archive/documentation/General/Reference/InfoPlistKeyReference/Articles/CocoaKeys.html)

---

### 6. "App crashes on launch"

**Common causes:**
- Missing splash screen assets
- JavaScript errors in injected code
- Plugin not compiled
- Broken native code

**Debug process:**
1. Test on real device (not just simulator)
2. Check Xcode console for errors
3. Safari Web Inspector → Console tab
4. Validate all injected JS with `node --check`

**Fix:**
- Review crash logs in Xcode → Window → Devices and Simulators → View Device Logs
- Test on multiple iOS versions (14, 15, 16, 17)
- Use `@capacitor/assets generate` for splash screens

---

### 7. "Content violates guidelines"

**Common violations:**
- Placeholder content (Lorem ipsum, fake data)
- Broken links or images
- Inappropriate content (even in test data)
- Gambling, adult content without proper age gates

**Fix:**
- Use realistic, production-quality content
- Test all links and images
- Remove debug/test data
- Add age gates if needed (18+ content)

---

## Pre-Flight Checklist

Before submitting to App Review:

- [ ] Account deletion implemented and tested
- [ ] Demo account created and tested
- [ ] Privacy policy uploaded and linked
- [ ] All app icons generated (13 sizes)
- [ ] Screenshots captured (all required sizes)
- [ ] App description and keywords finalized
- [ ] Usage descriptions added to Info.plist
- [ ] Apple Sign In implemented (if using social auth)
- [ ] Tested on real device (not just simulator)
- [ ] All injected JavaScript validated
- [ ] No placeholder content (Lorem ipsum, etc.)
- [ ] No `server.url` in config (production build)
- [ ] Splash screen displays correctly
- [ ] Push notifications configured (if using)
- [ ] Deep links tested
- [ ] Offline behavior tested (airplane mode)

---

## App Review Notes Template

```
Demo Account:
Email: demo@yourapp.com
Password: Demo2024!

Account Deletion:
1. Log in with demo account
2. Tap Settings → Account → Delete Account
3. Confirm deletion
Deletion completes within 7 days per Privacy Policy.

App Features:
- Native booking engine with real-time availability
- AI-powered concierge using native speech recognition
- Push notifications for booking updates
- Deep linking for shared bookings
- Offline support for viewing past bookings

Special Testing Notes:
- Location permission used to show nearby services (tap "Browse" → "Nearby")
- Camera permission used for profile photo upload (tap Settings → Edit Profile)
- App is designed for users in UAE/Dubai region (some content may be region-specific)

Privacy Policy: https://sezn.ae/privacy
Support: support@sezn.ae

Thank you for reviewing our app!
```

---

## Timeline & Expectations

**Typical review time:** 24-48 hours (can be longer during holidays)

**Review process:**
1. Submit build → "Waiting for Review"
2. Review starts → "In Review"
3. If approved → "Pending Developer Release" or "Ready for Sale"
4. If rejected → Email with reason + ability to respond or submit new build

**Rejection response:**
- You can reply to rejection in App Store Connect (Resolution Center)
- Provide additional info or clarification
- Or submit new build with fixes

**Expedited review:**
- Available for critical bug fixes
- Request via App Store Connect → App Review → Request Expedited Review
- Must explain why (critical bug affecting users, time-sensitive event)
- Limited to 2 per year

---

## Post-Approval

**Release options:**
- **Automatic:** Goes live immediately upon approval
- **Manual:** You control release date/time (set in App Store Connect)

**Version updates:**
- Update version in Xcode: `CURRENT_PROJECT_VERSION` and `MARKETING_VERSION`
- Update in `Info.plist`: `CFBundleShortVersionString` and `CFBundleVersion`
- Update build number for each submission (must be unique)

**Monitoring:**
- Check crash reports: Xcode → Organizer → Crashes
- Monitor reviews: App Store Connect → Ratings and Reviews
- Track downloads: App Store Connect → Analytics

---

## Resources

- [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [App Store Connect Help](https://help.apple.com/app-store-connect/)
- [Common Rejection Reasons](https://developer.apple.com/app-store/review/rejections/)

---

**This checklist is comprehensive. Follow it to maximize approval chances and minimize back-and-forth with App Review.**
