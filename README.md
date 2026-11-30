# BookShelf

A personal book library and reading tracker built with React. BookShelf allows you to search for books, organize your personal collection, track reading progress, and keep private notes—all stored directly in your browser.

## Overview & Features

* **Dashboard:** Get a quick overview of your library stats, including total books, completed reads, currently reading, wishlist items, and recent additions.
* **Book Discovery:** Search by title or author via the **Google Books API**. If rate limits (HTTP 429) are reached, the app seamlessly falls back to the **Open Library API**. Duplicate entries are automatically prevented.
* **Library Management:** Filter your collection by status (*Want to Read*, *Currently Reading*, *Completed*), rate books (1–5 stars), and attach personal notes to each title.
* **Local Persistence:** Uses the browser's `LocalStorage` (`bookshelf_books` key) to keep your data intact across sessions without needing a backend or database.

## Tech Stack

* **Frontend:** React 19, Vite, Tailwind CSS v4
* **HTTP & Icons:** Axios, Lucide React
* **APIs:** Google Books API (Primary), Open Library API (Fallback)
* **Storage:** Browser LocalStorage

## Screenshots

### Dashboard
![Dashboard](Dashboard-1.png)

### Discover Books
![Discover](Discover.png)

### My Library
![My Library](<My Library.png>)

## Live Demo

[Open BookShelf](https://bookshelfzd.netlify.app/)

## Project Structure

```text
BookShelf/
├── public/
├── screenshots/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── BookCard.jsx
│   │   ├── Header.jsx
│   │   ├── SearchBookCard.jsx
│   │   ├── Sidebar.jsx
│   │   └── StatCard.jsx
│   ├── hooks/
│   │   └── useBooks.js
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Discover.jsx
│   │   └── MyLibrary.jsx
│   ├── services/
│   │   ├── googleBooksApi.js
│   │   └── openLibraryApi.js
│   ├── utils/
│   │   └── storage.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js