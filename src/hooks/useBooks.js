import { useState, useEffect } from 'react'
import { getSavedBooks, saveBooks } from '../utils/storage'

const useBooks = () => {
  const [books, setBooks] = useState(getSavedBooks)

  useEffect(() => {
    saveBooks(books)
  }, [books])

  const addBook = (book) => {
    const exists = books.some((item) => item.id === book.id)

    if (exists)
      return false;

    const info = book.volumeInfo

    const newBook = {
      id: book.id,
      title: info.title || 'Untitled',
      authors: info.authors || ['Unknown Author'],
      publishedDate: info.publishedDate || '',
      thumbnail: info.imageLinks?.thumbnail || '',
      description: info.description || '',
      status: 'Want to Read',
      rating: 0,
      notes: '',
    }

    setBooks((previousBooks) => [...previousBooks, newBook])

    return true
  }

  const updateBook = (id, updatedData) => {
    setBooks((previousBooks) =>
      previousBooks.map((book) =>
        book.id === id ? { ...book, ...updatedData } : book
      )
    )
  }

  const deleteBook = (id) => {
    setBooks((previousBooks) => previousBooks.filter((book) => book.id !== id))
  }

  return {
    books,
    addBook,
    updateBook,
    deleteBook,
  }
}

export default useBooks;