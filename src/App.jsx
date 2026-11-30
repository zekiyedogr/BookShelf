import { useState } from 'react'

import Dashboard from './pages/Dashboard'
import Discover from './pages/Discover'
import MyLibrary from './pages/MyLibrary'

import useBooks from './hooks/useBooks'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [searchQuery, setSearchQuery] = useState('')

  const { books, addBook, updateBook, deleteBook } = useBooks()

  const handleNavigation = (page) => {
    setCurrentPage(page)
  }

  const handleHeaderSearch = (query) => {
    setSearchQuery(query)
    setCurrentPage('discover')
  }

  return (
    <>
      {
        currentPage === 'dashboard' && (
          <Dashboard
            onNavigate={handleNavigation}
            books={books}
            onSearch={handleHeaderSearch}
          />
        )
      }

      {
        currentPage === 'discover' && (
          <Discover
            key={searchQuery}
            onNavigate={handleNavigation}
            onAddBook={addBook}
            libraryBooks={books}
            onSearch={handleHeaderSearch}
            initialQuery={searchQuery}
          />
        )
      }

      {
        currentPage === 'library' && (
          <MyLibrary
            onNavigate={handleNavigation}
            books={books}
            onUpdateBook={updateBook}
            onDeleteBook={deleteBook}
            onSearch={handleHeaderSearch}
          />
        )
      }
    </>
  )
}

export default App