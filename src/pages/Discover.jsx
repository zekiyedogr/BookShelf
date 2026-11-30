import { useState,useEffect } from 'react'
import { Search, BookOpen } from 'lucide-react'
import { searchBooks } from '../services/googleBooksApi'

import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import SearchBookCard from '../components/SearchBookCard'

const Discover = ({ onNavigate, onAddBook, libraryBooks = [], initialQuery = '' }) => {
    const [query, setQuery] = useState(initialQuery)
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(Boolean(initialQuery))
    const [error, setError] = useState('')

    
    useEffect(() => {
        if (!initialQuery.trim()) return

        let cancelled = false

        const loadInitialSearch = async () => {
            try {
                const results = await searchBooks(initialQuery.trim())

                if (cancelled) return

                setBooks(results)

                if (results.length === 0) 
                    setError('No books found.')
            }
            catch (err) {
                if (cancelled) return

                console.error('Search failed:', err)
                setError('Something went wrong. Please try again.')
            }
            finally {
                if (!cancelled)
                    setLoading(false)
            }
        }

        loadInitialSearch()

        return () => {
            cancelled = true
        }
    }, [initialQuery])

    const performSearch = async (searchQuery) => {
        if (!searchQuery.trim()) return
    
        setQuery(searchQuery)
        setLoading(true)
        setError('')
        setBooks([])
    
        try {
          const results = await searchBooks(searchQuery.trim())
          setBooks(results)
    
          if (results.length === 0) {
            setError('No books found.')
          }
        }
        catch (err) {
            console.error('Search failed:', err)
            setError('Something went wrong. Please try again.')
        }
        finally {
          setLoading(false)
        }
    }

    const handleSearch = (event) => {
        event.preventDefault()
        performSearch(query)
    }

    const handleHeaderSearch = (searchQuery) => {
        performSearch(searchQuery)
    }

    const handleAddBook = (book) => {
        const added = onAddBook(book)
        if (added)
            alert(`${book.volumeInfo.title} added to your library!`)

        else 
            alert('This book is already in your library.')        
    }

    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar onNavigate={onNavigate} activePage="discover" />

            <main className="min-w-0 flex-1">
                <Header
                    title="Discover Books"
                    subtitle="Find your next favorite book."
                    onSearch={handleHeaderSearch}
                />

                <div className="p-8">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">Explore the World of Books</h2>
                        <p className="mt-2 text-gray-500">Search millions of books and discover something new.</p>
                    </div>

                    <form className="mb-8 flex max-w-2xl gap-3" onSubmit={handleSearch} >
                        <div className="flex flex-1 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
                            <Search size={20} className="text-gray-400" />
                            <input
                                type="text"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder="Search by book title or author..."
                                className="w-full bg-transparent text-sm outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !query.trim()}
                            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Search
                        </button>
                    </form>

                    {
                        loading && (<p className="py-10 text-center text-gray-500">Searching books...</p>)
                    }

                    {
                        error && (<p className="py-6 text-center text-red-500">{error}</p>)
                    }

                    {
                        !loading && books.length > 0 && (
                            <>
                                <div className="mb-5">
                                    <h3 className="text-lg font-semibold text-gray-900">Search Results</h3>
                                    <p className="mt-1 text-sm text-gray-500">{books.length} books found</p>
                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                    {
                                        books.map((book) => {
                                            const isAlreadyAdded = libraryBooks.some((libraryBook) => libraryBook.id === book.id)
                                            return (
                                                <SearchBookCard
                                                    key={book.id}
                                                    book={book}
                                                    onAdd={handleAddBook}
                                                    isAlreadyAdded={isAlreadyAdded}
                                                />
                                            )
                                        })
                                    }
                                </div>
                            </>
                        )
                    }

                    {
                        !loading && !error && books.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <BookOpen size={48} className="text-indigo-300" />
                                <h3 className="mt-4 text-lg font-semibold text-gray-700">Discover Your Next Book</h3>
                                <p className="mt-2 text-sm text-gray-400">Enter a book title or author to start searching.</p>
                            </div>
                        )
                    }
                </div>
            </main>
        </div>
    )
}


export default Discover