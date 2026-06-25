# Capacitor API Reference

Quick reference for commonly used Capacitor plugins and APIs in iOS apps.

---

## Core APIs

### App

Get app info, handle lifecycle events, open URLs.

```javascript
import { App } from '@capacitor/app';

// Get app info
const info = await App.getInfo();
// { name, id, build, version }

// App state (active, inactive, background)
App.addListener('appStateChange', ({ isActive }) => {
  console.log('App state changed. Is active?', isActive);
});

// URL opened (deep links)
App.addListener('appUrlOpen', (data) => {
  console.log('App opened with URL:', data.url);
  // Example: sezn://booking/123
});

// Back button (Android only, but good to handle)
App.addListener('backButton', ({ canGoBack }) => {
  if (!canGoBack) {
    App.exitApp();
  } else {
    window.history.back();
  }
});

// Open external URL
await App.openUrl({ url: 'https://example.com' });
```

---

### Browser

Open URLs in system browser or in-app browser.

```javascript
import { Browser } from '@capacitor/browser';

// Open in system browser (Safari)
await Browser.open({ url: 'https://example.com' });

// Open in-app browser
await Browser.open({
  url: 'https://example.com',
  presentationStyle: 'popover',  // 'fullscreen', 'popover'
  toolbarColor: '#000000'
});

// Close in-app browser
await Browser.close();

// Listen for browser events
Browser.addListener('browserFinished', () => {
  console.log('Browser closed');
});
```

**Use case:** OAuth flows, external links, privacy policy.

---

### Clipboard

Read/write clipboard.

```javascript
import { Clipboard } from '@capacitor/clipboard';

// Write to clipboard
await Clipboard.write({
  string: 'Hello World'
});

// Read from clipboard
const { value } = await Clipboard.read();
console.log('Clipboard content:', value);

// Write URL
await Clipboard.write({
  url: 'https://example.com'
});

// Write image (base64)
await Clipboard.write({
  image: 'data:image/png;base64,iVBORw0KG...'
});
```

---

### Device

Get device information.

```javascript
import { Device } from '@capacitor/device';

// Device info
const info = await Device.getInfo();
console.log(info);
// {
//   model: "iPhone 14 Pro",
//   platform: "ios",
//   operatingSystem: "ios",
//   osVersion: "16.0",
//   manufacturer: "Apple",
//   isVirtual: false,
//   memUsed: 2000000000,
//   realDiskFree: 50000000000,
//   webViewVersion: "16.0"
// }

// Device ID (unique per app install)
const { identifier } = await Device.getId();

// Battery info
const battery = await Device.getBatteryInfo();
console.log('Battery level:', battery.batteryLevel);
console.log('Is charging?', battery.isCharging);

// Language code
const { value } = await Device.getLanguageCode();
console.log('Language:', value); // "en"
```

---

### Keyboard

Control and monitor keyboard.

```javascript
import { Keyboard } from '@capacitor/keyboard';

// Show keyboard
await Keyboard.show();

// Hide keyboard
await Keyboard.hide();

// Listen for keyboard events
Keyboard.addListener('keyboardWillShow', (info) => {
  console.log('Keyboard will show', info.keyboardHeight);
});

Keyboard.addListener('keyboardWillHide', () => {
  console.log('Keyboard will hide');
});

// Set accessory bar visibility (iOS only)
await Keyboard.setAccessoryBarVisible({ isVisible: true });

// Set scroll assist (iOS only)
await Keyboard.setScroll({ isDisabled: false });

// Set resize mode
await Keyboard.setResizeMode({ mode: 'native' });
// Options: 'native', 'body', 'ionic', 'none'
```

**Config (capacitor.config.json):**
```json
{
  "plugins": {
    "Keyboard": {
      "resize": "native",
      "style": "dark",
      "resizeOnFullScreen": true
    }
  }
}
```

---

### Network

Monitor network status.

```javascript
import { Network } from '@capacitor/network';

// Get current status
const status = await Network.getStatus();
console.log('Network status:', status);
// {
//   connected: true,
//   connectionType: "wifi" // "wifi", "cellular", "none"
// }

// Listen for network changes
Network.addListener('networkStatusChange', (status) => {
  console.log('Network status changed', status.connected);
});
```

**Use case:** Offline mode detection, show "no internet" banner.

---

### StatusBar

Control status bar appearance.

```javascript
import { StatusBar, Style } from '@capacitor/status-bar';

// Set style
await StatusBar.setStyle({ style: Style.Dark });
// Options: Style.Light, Style.Dark

// Set background color (Android only)
await StatusBar.setBackgroundColor({ color: '#000000' });

// Show/hide
await StatusBar.show();
await StatusBar.hide();

// Overlay web view (transparent background)
await StatusBar.setOverlaysWebView({ overlay: true });

// Get info
const { visible } = await StatusBar.getInfo();
```

**Config (capacitor.config.json):**
```json
{
  "plugins": {
    "StatusBar": {
      "style": "dark",
      "backgroundColor": "#000000"
    }
  }
}
```

---

### SplashScreen

Control splash screen.

```javascript
import { SplashScreen } from '@capacitor/splash-screen';

// Hide splash screen
await SplashScreen.hide();

// Show splash screen
await SplashScreen.show({
  autoHide: false,
  showDuration: 3000 // milliseconds
});
```

**Config (capacitor.config.json):**
```json
{
  "plugins": {
    "SplashScreen": {
      "launchShowDuration": 0,
      "launchAutoHide": true,
      "backgroundColor": "#ffffff",
      "showSpinner": false
    }
  }
}
```

---

## Data Storage

### Preferences

Simple key-value storage (replaces deprecated Storage plugin).

```javascript
import { Preferences } from '@capacitor/preferences';

// Set value
await Preferences.set({
  key: 'authToken',
  value: 'abc123'
});

// Get value
const { value } = await Preferences.get({ key: 'authToken' });
console.log('Token:', value);

// Remove value
await Preferences.remove({ key: 'authToken' });

// Clear all
await Preferences.clear();

// Get all keys
const { keys } = await Preferences.keys();
console.log('All keys:', keys);
```

**Storage location:** iOS Keychain (secure), not cleared on app update.

**Use case:** Auth tokens, user preferences, small data (<1MB per value).

---

### Filesystem

Read/write files.

```javascript
import { Filesystem, Directory } from '@capacitor/filesystem';

// Write file
await Filesystem.writeFile({
  path: 'myfile.txt',
  data: 'Hello World',
  directory: Directory.Documents
});

// Read file
const { data } = await Filesystem.readFile({
  path: 'myfile.txt',
  directory: Directory.Documents
});
console.log('File content:', data);

// Delete file
await Filesystem.deleteFile({
  path: 'myfile.txt',
  directory: Directory.Documents
});

// List files in directory
const { files } = await Filesystem.readdir({
  path: '',
  directory: Directory.Documents
});
console.log('Files:', files);

// Get URI for file
const { uri } = await Filesystem.getUri({
  path: 'myfile.txt',
  directory: Directory.Documents
});
console.log('File URI:', uri);

// Check if file exists
const { files } = await Filesystem.readdir({
  path: '',
  directory: Directory.Documents
});
const exists = files.includes('myfile.txt');
```

**Directories:**
- `Directory.Documents` — User documents (backed up)
- `Directory.Data` — App data (backed up)
- `Directory.Cache` — Temporary files (not backed up)
- `Directory.External` — External storage (Android only)

**Encoding:**
- `'utf8'` — Text files (default)
- `'base64'` — Binary files

---

## Camera & Media

### Camera

Take photos or pick from gallery.

```javascript
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

// Take photo
const image = await Camera.getPhoto({
  resultType: CameraResultType.Uri,
  source: CameraSource.Camera,
  quality: 90
});

console.log('Image URI:', image.webPath);

// Pick from gallery
const image = await Camera.getPhoto({
  resultType: CameraResultType.DataUrl,
  source: CameraSource.Photos,
  quality: 90
});

// Use as <img> source
const img = document.getElementById('myImage');
img.src = image.dataUrl;

// Options
await Camera.getPhoto({
  resultType: CameraResultType.Uri,  // Uri, Base64, DataUrl
  source: CameraSource.Prompt,       // Prompt, Camera, Photos
  quality: 90,                        // 0-100
  allowEditing: true,                 // iOS crop UI
  width: 500,                         // Max width
  height: 500,                        // Max height
  saveToGallery: true                 // Save copy to gallery
});
```

**Permissions required:** `NSCameraUsageDescription`, `NSPhotoLibraryUsageDescription` in Info.plist.

---

### Share

Native share sheet.

```javascript
import { Share } from '@capacitor/share';

// Share text
await Share.share({
  title: 'Check this out',
  text: 'Really awesome thing you need to see',
  url: 'https://example.com',
  dialogTitle: 'Share with friends'
});

// Check if sharing is available
const { value } = await Share.canShare();
if (value) {
  await Share.share({ text: 'Hello' });
}
```

**iOS behavior:** Opens native share sheet with apps like Messages, Mail, Twitter, etc.

---

## Notifications

### Local Notifications

Schedule local notifications.

```javascript
import { LocalNotifications } from '@capacitor/local-notifications';

// Request permission
const { display } = await LocalNotifications.requestPermissions();

// Schedule notification
await LocalNotifications.schedule({
  notifications: [
    {
      title: 'Booking Reminder',
      body: 'Your reservation is tomorrow at 7 PM',
      id: 1,
      schedule: { at: new Date(Date.now() + 1000 * 60 * 60 * 24) }, // 24h from now
      sound: 'default',
      attachments: undefined,
      actionTypeId: '',
      extra: { bookingId: '123' }
    }
  ]
});

// Listen for notification tap
LocalNotifications.addListener('localNotificationActionPerformed', (notification) => {
  console.log('Notification tapped:', notification);
  const bookingId = notification.notification.extra.bookingId;
  // Navigate to booking details
});

// Get pending notifications
const { notifications } = await LocalNotifications.getPending();

// Cancel notification
await LocalNotifications.cancel({ notifications: [{ id: 1 }] });
```

**Config:** No special config needed for local notifications.

---

### Push Notifications

Register for push notifications.

```javascript
import { PushNotifications } from '@capacitor/push-notifications';

// Request permission
let permStatus = await PushNotifications.requestPermissions();

if (permStatus.receive === 'granted') {
  // Register for push
  await PushNotifications.register();
}

// Get device token (for server)
PushNotifications.addListener('registration', (token) => {
  console.log('Push registration token:', token.value);
  // Send to your server
});

// Handle registration error
PushNotifications.addListener('registrationError', (error) => {
  console.error('Push registration error:', error);
});

// Handle push received (app in foreground)
PushNotifications.addListener('pushNotificationReceived', (notification) => {
  console.log('Push received:', notification);
  // Show in-app notification
});

// Handle push tapped
PushNotifications.addListener('pushNotificationActionPerformed', (notification) => {
  console.log('Push tapped:', notification);
  const data = notification.notification.data;
  // Navigate based on data
});
```

**Requirements:**
1. Add Push Notifications capability in Xcode
2. Configure APNs certificate in Apple Developer Portal
3. Backend server to send notifications

---

## Location

### Geolocation

Get device location.

```javascript
import { Geolocation } from '@capacitor/geolocation';

// Request permission
const permissionStatus = await Geolocation.requestPermissions();

// Get current position
const position = await Geolocation.getCurrentPosition();
console.log('Current position:', position);
// {
//   coords: {
//     latitude: 25.276987,
//     longitude: 55.296249,
//     accuracy: 10,
//     altitude: 0,
//     altitudeAccuracy: 0,
//     heading: 0,
//     speed: 0
//   },
//   timestamp: 1678901234567
// }

// Watch position (continuous updates)
const watchId = await Geolocation.watchPosition({
  enableHighAccuracy: true,
  timeout: 10000,
  maximumAge: 0
}, (position, err) => {
  if (position) {
    console.log('Position update:', position.coords);
  }
});

// Stop watching
await Geolocation.clearWatch({ id: watchId });

// Check permissions
const permissions = await Geolocation.checkPermissions();
console.log('Location permissions:', permissions.location);
// 'granted', 'denied', 'prompt'
```

**Permissions required:** `NSLocationWhenInUseUsageDescription` in Info.plist.

---

## Utilities

### Haptics

Trigger haptic feedback.

```javascript
import { Haptics, ImpactStyle } from '@capacitor/haptics';

// Impact feedback
await Haptics.impact({ style: ImpactStyle.Light });
// Options: ImpactStyle.Light, ImpactStyle.Medium, ImpactStyle.Heavy

// Notification feedback
await Haptics.notification({ type: 'SUCCESS' });
// Options: 'SUCCESS', 'WARNING', 'ERROR'

// Selection feedback (for picker-style interactions)
await Haptics.selectionStart();
await Haptics.selectionChanged();
await Haptics.selectionEnd();

// Vibrate (deprecated, use impact instead)
await Haptics.vibrate({ duration: 300 });
```

**Use case:** Button taps, swipe actions, form validation feedback.

---

### Dialog

Native alert, confirm, prompt dialogs.

```javascript
import { Dialog } from '@capacitor/dialog';

// Alert
await Dialog.alert({
  title: 'Error',
  message: 'Something went wrong'
});

// Confirm
const { value } = await Dialog.confirm({
  title: 'Confirm',
  message: 'Are you sure?',
  okButtonTitle: 'Yes',
  cancelButtonTitle: 'No'
});

if (value) {
  console.log('User clicked Yes');
}

// Prompt
const { value, cancelled } = await Dialog.prompt({
  title: 'Enter your name',
  message: 'What is your name?',
  okButtonTitle: 'Submit',
  cancelButtonTitle: 'Cancel',
  inputPlaceholder: 'John Doe'
});

if (!cancelled) {
  console.log('User entered:', value);
}
```

---

### Toast

Show toast messages.

```javascript
import { Toast } from '@capacitor/toast';

await Toast.show({
  text: 'Settings saved successfully',
  duration: 'short', // 'short' (2s), 'long' (3.5s)
  position: 'bottom' // 'top', 'center', 'bottom'
});
```

**iOS behavior:** Shows as banner at top or bottom (not native iOS toast, but styled to fit).

---

## HTTP

### Http

Native HTTP requests (bypasses CORS, supports file uploads).

```javascript
import { CapacitorHttp } from '@capacitor/core';

// GET request
const { data } = await CapacitorHttp.get({
  url: 'https://api.example.com/users',
  headers: {
    'Authorization': 'Bearer token123'
  }
});

// POST request
const response = await CapacitorHttp.post({
  url: 'https://api.example.com/users',
  headers: {
    'Content-Type': 'application/json'
  },
  data: {
    name: 'John Doe',
    email: 'john@example.com'
  }
});

// Upload file
const formData = new FormData();
formData.append('file', file);

const upload = await CapacitorHttp.post({
  url: 'https://api.example.com/upload',
  headers: {
    'Content-Type': 'multipart/form-data'
  },
  data: formData
});

// Download file
const download = await CapacitorHttp.downloadFile({
  url: 'https://example.com/file.pdf',
  filePath: 'document.pdf',
  fileDirectory: Directory.Documents
});
```

**Advantages over fetch:**
- No CORS restrictions
- Better file upload/download support
- Works with SSL pinning

---

## Platform Detection

```javascript
import { Capacitor } from '@capacitor/core';

// Check platform
const platform = Capacitor.getPlatform();
// 'ios', 'android', 'web'

if (platform === 'ios') {
  // iOS-specific code
}

// Check if native
const isNative = Capacitor.isNativePlatform();

// Check if plugin available
const isAvailable = Capacitor.isPluginAvailable('Camera');

// Convert file path to web path
const webPath = Capacitor.convertFileSrc('file:///path/to/file.jpg');
// Use in <img src={webPath}>
```

---

## Full Example: Login Flow

```javascript
import { Preferences } from '@capacitor/preferences';
import { Device } from '@capacitor/device';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { StatusBar, Style } from '@capacitor/status-bar';

async function login(email, password) {
  try {
    // Get device info for analytics
    const device = await Device.getInfo();
    
    // Login API call
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, device: device.model })
    });
    
    const { token, user } = await response.json();
    
    // Save token securely
    await Preferences.set({
      key: 'authToken',
      value: token
    });
    
    // Haptic feedback
    await Haptics.notification({ type: 'SUCCESS' });
    
    // Update status bar for logged-in state
    await StatusBar.setStyle({ style: Style.Dark });
    
    // Navigate to home
    window.location.href = '/home';
    
  } catch (error) {
    // Error haptic
    await Haptics.notification({ type: 'ERROR' });
    
    // Show error
    alert('Login failed: ' + error.message);
  }
}
```

---

**This API reference covers the most commonly used Capacitor plugins. For full documentation, see [capacitorjs.com/docs/apis](https://capacitorjs.com/docs/apis).**
