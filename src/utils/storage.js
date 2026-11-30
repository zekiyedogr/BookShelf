const STORAGE_KEY = 'bookshelf_books'

export const getSavedBooks = () => {
  try {
    const books = localStorage.getItem(STORAGE_KEY)
    return books ? JSON.parse(books) : []
  }
  catch (error) {
    console.error('Storage read error:', error)
    return []
  }
}

export const saveBooks = (books) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books))
}
