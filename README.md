# Book Finder

A cross-platform mobile app for searching books in the Open Library catalog and viewing information about a selected work. Built with React Native and TypeScript for iOS and Android.

## Features

- Search by title or author (minimum query length: 3 characters).
- Paginated search results, with 20 results requested per page.
- A details screen for the selected work, including available description, subjects, cover, publication date, publisher, and page count.
- Loading, empty, and error states, with retry actions for failed requests.
- Request timeout (15 seconds) and a "Still loading..." message when a request takes longer than 3 seconds.
- Previously loaded searches and book details can be reopened offline after an app restart.
- Medium-size cover images on both screens, with placeholder artwork when a cover is unavailable or cannot be loaded.
- Native stack navigation between search results and book details.

Book and edition metadata may be incomplete because the app displays data supplied by Open Library.

## Demo

| iOS                                                  | Android                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------ |
| <img src="doc/ios.gif" width="250" alt="iOS demo" /> | <img src="doc/android.gif" width="250" alt="Android demo" /> |

## Technology

- **Framework:** React Native (bootstrapped with [`@react-native-community/cli`](https://github.com/react-native-community/cli))
- **Language:** TypeScript
- **Navigation:** React Navigation Native Stack
- **Data Fetching and Caching:** TanStack Query with AsyncStorage for persistence and NetInfo for connectivity
- **Styling:** React Native `StyleSheet`
- **Data Source:** [Open Library Search, Works, and Editions APIs](https://openlibrary.org/developer/api)

## Requirements

Use the React Native environment setup for your operating system. This project requires Node.js `^22.13.0`, `^24.3.0`, or `>=26.0.0` (odd-numbered releases such as 23.x and 25.x are not supported). iOS development also requires Xcode and CocoaPods; Android development requires Android Studio and the Android SDK.

## Getting started

Install JavaScript dependencies from the project root:

```sh
npm install
```

For iOS, install the Ruby dependencies and CocoaPods dependencies:

```sh
bundle install
cd ios
bundle exec pod install
cd ..
```

Start Metro in one terminal:

```sh
npm start
```

In another terminal, launch the app on a running emulator or connected device:

```sh
npm run ios
```

or:

```sh
npm run android
```

## App structure

```text
src/
├── app/                  # Native stack navigation and route parameter types
├── components/           # Shared loading, error, empty, and detail UI
├── constants/            # Shared UI constants
├── features/books/
│   ├── api/              # Open Library requests
│   ├── components/       # Book search and detail components
│   ├── hooks/            # Slow-request feedback hook
│   ├── mappers/          # API response to app model mapping
│   ├── queries/          # Query keys and TanStack Query hooks
│   ├── screens/
│   │   ├── home/         # Search screen and focused tests
│   │   └── book-details/ # Book details screen and focused tests
│   ├── types/            # API DTOs and app-facing book models
│   └── utils/            # Formatting and request timeout helpers
├── providers/            # TanStack Query provider
└── theme/                # Colors, spacing, and typography
```

## Data flow

1. The user enters a title or author and submits the search.
2. The search screen calls the Open Library Search API and loads more results as the list reaches the end. Clearing the search field or leaving only whitespace resets the results.
3. Selecting a result navigates to the details screen with the work key and author names from the search result.
4. The details screen loads the work data and the first edition returned by Open Library.
5. API responses are mapped to app-facing TypeScript models before they reach the UI.

## Offline use

While online, submit a search and open a book to cache its details. After restarting offline, submit the same search again to see the saved results. Only successfully loaded results, pages, and details are available; new requests wait for a connection. Work and edition details are cached separately, so edition fields show as unavailable if that edition was not loaded successfully while online. The saved cache expires after 24 hours without a new snapshot. Cover images are not explicitly saved for offline use.

## Checks

The project includes scripts for tests, TypeScript checking, and linting:

```sh
npm test
npm run typecheck
npm run lint
```

The test suite includes API, mapper, utility, timeout, screen, and app-render coverage. Run the focused feature tests directly:

```sh
npm test -- --runInBand src/features/books
```

Jest is configured to transform the React Navigation ES modules used by the app render test.

## Known issues

- **Failed next-page loads are silent.** If loading the next page of search results fails, the already loaded results stay visible, but there is no inline error, footer loader, or retry button at the end of the list.
- **Edition details may not match the expected edition.** The details screen uses the first edition returned by Open Library for a work, which may be a different language or printing.
- **Offline edition data depends on a successful earlier load.** If the edition request did not complete successfully while online, edition-only fields are unavailable offline.
- **Author names depend on the search result.** The work endpoint returns only author keys, so author names are passed from the search result instead of making an extra request per author. If they are missing, the details screen shows "Unknown author".
- **Incomplete API data.** Book and edition metadata depends on Open Library and may be missing; empty fields are shown as "—".

## TODO and potential improvements

Given the limited time for this task, I focused on the required flows, error and slow-network handling, and tests for the riskiest logic. With more time, I would:

- Add a footer loader and an inline retry for failed pagination requests.
- Fetch author names from the Authors API when they are not passed from search (for example, for deep links).
- Let users browse and select a specific edition.
- Add runtime validation for API responses (for example, with Zod) to handle schema changes more safely.
- Expand tests for pagination, navigation, and additional incomplete API responses.
