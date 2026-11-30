import { useState } from 'react'
import { BookOpen, Search, Trash2, Star, Filter, NotebookPen } from 'lucide-react'

import Sidebar from '../components/Sidebar'
import Header from '../components/Header'

const MyLibrary = ({ onNavigate, books = [], onUpdateBook, onDeleteBook, onSearch }) => {
    const [search, setSearch] = useState('')
    const [statusFilter, setStatusFilter] = useState('All')

    const filteredBooks = books.filter((book) => {
        const searchText = search.toLowerCase()

        const matchesSearch =
        (book.title || '').toLowerCase().includes(searchText) ||
        (Array.isArray(book.authors) ? book.authors.join(', ') : '').toLowerCase().includes(searchText)

        const matchesStatus =
        statusFilter === 'All' || book.status === statusFilter

        return matchesSearch && matchesStatus
    })

    const handleStatusChange = (book, status) => {
        onUpdateBook(book.id, { status })
    }

    const handleRatingChange = (book, rating) => {
        onUpdateBook(book.id, { rating: Number(rating) })
    }

    const handleDelete = (book) => {
        const confirmed = window.confirm(
        `"${book.title}" will be removed from your library. Continue?`
        )

        if (confirmed) {
        onDeleteBook(book.id)
        }
    }

    const handleNotesChange = (book, notes) => {
        onUpdateBook(book.id, { notes })
    }


    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar activePage="library" onNavigate={onNavigate} />

            <main className="min-w-0 flex-1">
                <Header
                    title="My Library"
                    subtitle="Manage your personal book collection."
                    onSearch={onSearch}
                />
                <div className="p-8">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-gray-900">Your Collection</h2>
                        <p className="mt-2 text-gray-500">You have {books.length} books in your library.</p>
                    </div>

                <div className="mb-6 flex flex-col gap-3 sm:flex-row">
                    <div className="flex flex-1 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
                        <Search size={20} className="text-gray-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search by title or author..."
                            className="w-full bg-transparent text-sm outline-none"
                        />
                    </div>
                    <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4">
                        <Filter size={18} className="text-gray-400" />
                        <select
                            value={statusFilter}
                            onChange={(event) => setStatusFilter(event.target.value)}
                            className="bg-transparent py-3 text-sm outline-none"
                        >
                            <option value="All">All Books</option>
                            <option value="Want to Read">Want to Read</option>
                            <option value="Currently Reading">Currently Reading</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                </div>

                <div className="mb-5 text-sm text-gray-500">
                    Showing {filteredBooks.length} of {books.length} books
                </div>

                {
                    filteredBooks.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
                            <BookOpen size={40} className="mx-auto text-gray-300" />
                            <h3 className="mt-4 font-semibold text-gray-700">
                                {
                                    books.length === 0 ? 'Your library is empty' : 'No books found'
                                }
                            </h3>

                        <p className="mt-2 text-sm text-gray-400">
                            {
                                books.length === 0 ? 'Discover books and add your first book.' : 'Try changing your search or filter.'
                            }
                        </p>

                        {books.length === 0 && (
                            <button
                            onClick={() => onNavigate('discover')}
                            className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                            >
                            Discover Books
                            </button>
                        )}
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                            {
                                filteredBooks.map((book) => (
                                    <div key={book.id} className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                                        <div className="flex h-48 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
                                            {
                                                book.thumbnail ? (
                                                    <img
                                                        src={book.thumbnail}
                                                        alt={book.title}
                                                        className="h-full w-full object-contain"
                                                    />
                                                ) : (
                                                    <span className="p-4 text-center font-semibold text-gray-500">{book.title}</span>
                                                )
                                            }
                                        </div>
                                        
                                        <h3 className="mt-4 line-clamp-2 min-h-12 font-semibold text-gray-900">{book.title}</h3>
                                        <p className="mt-1 line-clamp-2 min-h-10 text-sm text-gray-500">
                                            {
                                                Array.isArray(book.authors)
                                                ? book.authors.join(', ') || 'Unknown Author'
                                                : 'Unknown Author'
                                            }
                                        </p>
                                        <label className="mt-4 block text-xs font-medium text-gray-500">Reading Status</label>

                                        <select
                                            value={book.status}
                                            onChange={(event) => handleStatusChange(book, event.target.value)}
                                            className="mt-1 w-full rounded-lg border border-gray-200 bg-white p-2 text-sm outline-none focus:border-indigo-500"
                                        >
                                            <option value="Want to Read">Want to Read</option>
                                            <option value="Currently Reading">Currently Reading</option>
                                            <option value="Completed">Completed</option>
                                        </select>
                                        <label className="mt-4 flex items-center gap-2 text-xs font-medium text-gray-500">
                                            <Star size={14} className="text-amber-500" />Rating
                                        </label>

                                        <select
                                            value={book.rating || 0}
                                            onChange={(event) => handleRatingChange(book, event.target.value) }
                                            className="mt-1 w-full rounded-lg border border-gray-200 bg-white p-2 text-sm outline-none focus:border-indigo-500"
                                        >
                                            <option value="0">Not rated</option>
                                            {[1, 2, 3, 4, 5].map((rating) => (
                                                <option key={rating} value={rating}>{rating} / 5</option>
                                            ))}
                                        </select>
                                        <div className="mt-4">
                                            <label className="flex items-center gap-2 text-xs font-medium text-gray-500">
                                                <NotebookPen size={14} />My Notes
                                            </label>

                                            <textarea
                                                value={book.notes || ''}
                                                onChange={(event) => handleNotesChange(book, event.target.value)}
                                                placeholder="Write your thoughts about this book..."
                                                rows={3}
                                                className="mt-2 w-full resize-y rounded-lg border border-gray-200 p-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                                            />
                                            <p className="mt-1 text-right text-xs text-gray-400">{(book.notes || '').length} characters</p>
                                        </div>
                                        <button
                                            onClick={() => handleDelete(book)}
                                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-100"
                                        >
                                            <Trash2 size={16} />Remove Book
                                        </button>
                                    </div>
                                ))
                            }
                        </div>
                    )
                }
                </div>
            </main>
        </div>
    )
}

export default MyLibrary
