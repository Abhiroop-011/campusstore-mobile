
# CampusStore

A React Native app for browsing campus essentials, built with
Expo, TypeScript, and Expo Router.

Current milestone: **Assignment 2 - Interactive Home and Categories**.

## Assignment 2 - Interactive Home and Categories

### Features

- Controlled search input using `useState`, `value`, and `onChangeText`.
- Clear button appears whenever the input is nonempty.
- Search preview appears only when the input contains non-whitespace text.
- Four campus categories: Lecture Kit, Study Snacks, Water & Bottles, and Hostel Basics.
- Typed local category data and a reusable `CategoryCard` component.
- Two-column grid rendered with `map`, stable ID keys, and Flexbox wrapping.
- Accessible category buttons display an alert with the selected category's name.
- A1 header, location, safe-area layout, scrolling, and Home/Explore tabs retained.

Search displays a preview only; it does not filter the categories. Category
navigation and product listings are reserved for later milestones.

### Files and TypeScript model

```text
src/
  app/index.tsx                 # Home, search state, grid, and alert callback
  components/CategoryCard.tsx   # Reusable image/name card with typed props
  data/categories.ts           # Category type and four sample categories
```

```ts
type Category = {
  id: string;
  name: string;
  image: string;
};
```

The data array uses `Category[]`. Each card receives a `category: Category`
and an `onPress: (category: Category) => void` callback. Home supplies the
callback, and the card calls it with the selected category when tapped.

### Manual test checklist

- Type `notebooks`: the Clear button and search preview appear.
- Tap Clear: input, preview, and Clear button reset.
- Enter only spaces: Clear is visible, but the preview is hidden.
- Four category cards display images and names in two columns.
- Each card opens an alert with its own category name on Android/iOS.
- Typing in search does not filter or hide the categories.
- Home/Explore tabs, header, location, and scrolling continue to work.

### Screenshots

![A2 category grid](docs/screenshots/a2-categories.jpeg)

![A2 search preview](docs/screenshots/a2-search.jpeg)

### Demo

[Watch the Assignment 2 demo](docs/demos/demo2.mp4)

### Change summary

Extended A1 with controlled search, conditional preview and clear controls,
typed category data, reusable cards, and category-specific alerts.
TypeScript and ESLint checks pass for A2.

Milestone tag: `assignment-2`.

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

Milestone tag: `assignment-1`.
