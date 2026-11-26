# PolicyPocket

A small insurance app built in bare React Native (0.88) + TypeScript for the Asego assignment. You can log in, browse your policies, open a policy, raise a claim with documents attached, and follow each claim's progress on a timeline.

**APK:** grab it from the [Releases page](https://github.com/rishabhtiwari-dev/Asego_Assignment-/releases).

**Demo login**

```
Email:    rishabh@asego.in
Password: Policy@2026
```

There's also an "Auto-fill" button on the login screen so you don't have to type it.

## What's in it

**Login / logout**
Credentials are hardcoded. The session is saved in AsyncStorage so the app remembers you after a restart. Logging out wipes the session, cached claims and settings.

**Policy list**
Policies come from `mock-api/db.json`. By default the app reads the bundled JSON with an artificial delay (800 ms), so the APK works without any server. You can also point it at json-server (see below). The list has:
- a skeleton loader, an error state with retry, and an empty state
- pull-to-refresh
- search by policy number (try `POL-TRV` or `POL-HLT`)
- status filters: All / Active / Expired / Cancelled, with counts

**Policy detail**
Coverage, premium, deductible, nominee, helpline, a progress bar for the policy term, the list of benefits, and any claims already filed against that policy. Expired and cancelled policies can't raise a claim, and the screen tells you why.

**Raise a claim**
Pick the policy, claim type, incident date (future dates are blocked), amount and a description. You attach 1 to 3 documents from the gallery, camera or file picker. Each attachment shows a thumbnail (or a file-type tile for PDFs/DOCs), the file name and the size. You can tap one to preview it or remove it.

**Claims list + timeline**
Every claim shows a timeline: Submitted → Under review → Approved or Rejected. Since there's no real backend moving claims forward, each card has a small "demo simulator" with buttons to push the claim to the next stage, so you can see the timeline change.

## A few extras I added

- **Wallet summary** at the top of the policy list: total active cover, open claims, and policies expiring in the next 30 days.
- **Digital e-card** for each policy, which you can share through the phone's share sheet.
- **API Lab** (Account tab). I wanted the reviewer to be able to see the loading, error and empty states without editing code, so this screen lets you force an API error, force an empty list, change the fake latency, or switch between bundled JSON and json-server. All of it works inside the APK.

## How the code is organised

Each screen and component lives in its own folder with three files:

```
PolicyListScreen/
  PolicyListScreen.tsx         # just the UI (JSX)
  PolicyListScreen.styles.ts   # StyleSheet
  usePolicyListScreen.ts       # state, handlers, derived values
```

The `.tsx` file only renders. Anything that makes a decision (filtering, which empty state to show, button labels, what's selected) is in the hook. That keeps the views easy to read, and the logic can be tested without rendering anything.

The rest of `src/`:

```
services/     API calls, AsyncStorage, image/document pickers
store/        AppContext and useAppState (session, policies, claims, settings)
navigation/   stack + bottom tabs
components/   reusable pieces: common/, policy/, claim/
constants/    credentials, limits, filter options, storage keys
types/        TypeScript types
utils/        formatters, date helpers, validators
theme/        colours, spacing, typography
```

## Running it locally

```bash
npm install
npm start          # Metro
npm run android    # in a second terminal
```

### Using json-server instead of the bundled JSON (optional)

You don't need this to try the app. The APK uses the bundled JSON by default and works on any phone without a server. json-server mode is there if you want the data to come from a real HTTP API.

1. Clone the repo and install dependencies:
   ```bash
   git clone https://github.com/rishabhtiwari-dev/Asego_Assignment-.git
   cd Asego_Assignment-
   npm install
   ```
2. Start the server (keep this terminal open):
   ```bash
   npm run api        # serves mock-api/db.json on port 3001
   ```
3. In the app, go to **Account → API Source → json-server**, enter the URL below, and tap **Apply & Sync Server**.

| Where the app runs | URL to use |
|---|---|
| Android emulator | `http://10.0.2.2:3001` (already the default) |
| Real phone | `http://<your-computer-IP>:3001`, for example `http://192.168.1.5:3001` |

`10.0.2.2` only works inside the emulator, where it points to your computer. A real phone needs your computer's local IP: run `ipconfig` on Windows (look for "IPv4 Address") or `ipconfig getifaddr en0` on a Mac. The phone and computer must be on the same Wi-Fi.

If the app shows "Request timed out", check that `npm run api` is still running, that the IP is correct, and that your firewall allows Node.js on port 3001. To go back to the bundled data, switch API Source to **Local JSON (APK)**.

### Checks

```bash
npm run typecheck
npm run lint
npm test
```

### Building the APK

```bash
cd android
./gradlew assembleRelease
# output: android/app/build/outputs/apk/release/app-release.apk
```

The release build is signed with the debug keystore, which is fine for a demo but not for the Play Store.

## Decisions and trade-offs

- **Context instead of Redux.** The global state is small (session, policies, claims, settings), so a single context was enough. If the app grew, I'd split it into separate contexts or move to Zustand/Redux Toolkit to avoid unnecessary re-renders.
- **Attachments stay on the device.** Files are stored as local URIs with the claim. A real app would upload them and keep the server URLs.
- **Mock auth.** The "token" is fake and lives in AsyncStorage. In production it should go in the Keychain/Keystore, with expiry and refresh handling.
- **The claim simulator is only for the demo.** In reality the status would change on the server and the app would just fetch it.

## Things I'd do with more time

- Debounce the search and add pagination for large policy lists
- Ignore stale API responses when settings are switched quickly
- More tests, especially for the hooks and the claim form
- Dark mode
