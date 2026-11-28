# Pokemon Card List App
Link: https://drive.google.com/file/d/1LILcc8WV_IFEm55glooJ60i9G1GX0e_i/view?usp=sharing
A React Native (Expo) app that shows Pokemon grouped by type, with their trading cards. Users can **add**, **edit** and **delete** Pokemon. Built for C346 Week 6 Submission.

## Features

- **View:** Pokemon are grouped into Electric, Water and Fire sections, each with a coloured header and icon, shown in a `SectionList`.
- **Add:** Enter a name and card number, choose a type, preview the card, then add it to the list. Empty fields are rejected with an alert.
- **Edit:** Tap a Pokemon to change its name, card number or type. Changing the type moves it to the other section.
- **Delete:** Remove a Pokemon from the Edit screen, with a Yes/No confirmation.
- **Navigation:** Three screens (Home, Add, Edit) connected with React Navigation.
- **Styling:** Layout and styling with `StyleSheet` and flexbox.

## Project structure

```
.
├── App.js            # Home, Add and Edit screens + navigation stack
├── Data.js           # datasource (Pokemon list) and getCardUrl()
└── styles/
    └── Styles.js     # homeStyles and formStyles (StyleSheet.create)
```

## Getting started

1. Install dependencies:

   ```bash
   npm install
   ```

   If any package is missing, install the ones this app uses:

   ```bash
   npx expo install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context @react-native-picker/picker
   ```

2. Start the app:

   ```bash
   npx expo start
   ```

3. Open it with the Expo Go app on your phone, or in an Android/iOS emulator.

Card images load from the internet, so the device needs to be online.

## How to use

| Action | Steps |
| ------ | ----- |
| Add a Pokemon | Tap **ADD POKEMON**, enter a name and card number, choose a type, tap **Add** |
| Edit a Pokemon | Tap a Pokemon, change its details, tap **Save** |
| Move to another type | In Edit, choose a different type, tap **Save** |
| Delete a Pokemon | Tap a Pokemon, tap **Delete**, then **Yes** |
| Go back without changes | Tap **Cancel** |

## How it works

- `Data.js` exports one shared `datasource` array. Each section has a `title`, colours, an icon name and a `data` array of `{name, card}` items.
- **Home** reads `datasource` and shows it in a `SectionList`. Tapping an item calls `navigation.navigate('Edit', {index, type, name, card})`.
- **Add** pushes a new item into the chosen section of `datasource`, then returns to Home.
- **Edit** reads `route.params`, then either replaces the item, moves it to another section, or removes it with `splice`.
- Home shows the updated list because it reads the same shared array.

## Known limitations

- Data is stored in memory only, so the list resets to the starting Pokemon when the app reloads.
- Duplicate Pokemon are allowed, and card numbers are not checked against real cards. A wrong number shows no image.

## Tech

React Native, Expo, React Navigation (native stack), `@react-native-picker/picker`, `@expo/vector-icons`