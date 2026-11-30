
# CampusStore

A React Native app for browsing campus essentials, built with
Expo, TypeScript, and Expo Router.

## Assignment 1 — Static Home Screen

### Features

- CampusStore header with tagline and campus location.
- Horizontal location row using Flexbox.
- Search input with a helpful placeholder.
- Scrollable "Shop by Category" introduction.
- Safe-area layout and styles defined with StyleSheet.create.

The search input accepts text. Search filtering and category
cards are not implemented in this milestone.

### Run locally

From the folder containing package.json:

```bash
npm install
npx expo start
```

Open the app on a compatible phone with Expo Go or an Android emulator.

### Code checks

```bash
npx tsc --noEmit
npx expo lint
```

Both checks pass for this milestone.

### Manual test checklist

- Home opens without a crash.
- Header, location, search input, and category introduction are visible.
- Search input accepts text.
- Content remains readable on a small phone.
- Content can scroll when it exceeds the available space.
- Home and Explore tabs still switch.

### Screenshots

![Home screen](docs/screenshots/a1-home.jpeg)

![Search input with text](docs/screenshots/a1-search.jpeg)

### Demo

[Watch the Assignment 1 demo](docs/demos/demo1.mp4)

### Change summary

Replaced the starter Home screen with the CampusStore layout.
Configured ESLint, corrected the starter web-tab ref type, and
documented an intentional hydration-related lint exception.
