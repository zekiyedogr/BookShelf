import { BookOpen, BookCheck, Clock3, Bookmark, Plus } from 'lucide-react'


import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import StatCard from '../components/StatCard'
import BookCard from '../components/BookCard'

const Dashboard = ({ onNavigate, books: libraryBooks = [], onSearch }) => {
    const totalBooks = libraryBooks.length
    const completedBooks = libraryBooks.filter((book) => book.status === 'Completed').length
    const readingBooks = libraryBooks.filter((book) => book.status === 'Currently Reading').length
    const wantToReadBooks = libraryBooks.filter((book) => book.status === 'Want to Read').length

    return (
        <div className="flex min-h-screen bg-gray-50">
        <Sidebar activePage="dashboard" onNavigate={onNavigate} />
        <main className="min-w-0 flex-1">
            <Header
                title="My Dashboard"
                subtitle="Welcome back! Ready for your next adventure."
                onSearch={onSearch}
            />
            <div className="p-8">
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Your Reading Overview</h2>
                <p className="mt-2 text-gray-500">Keep track of your reading journey.</p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard
                    title="Total Books"
                    value={totalBooks}
                    description="Books in your library"
                    icon={BookOpen}
                    color="bg-indigo-50 text-indigo-600"
                />

                <StatCard
                    title="Completed"
                    value={completedBooks}
                    description="Books you've finished"
                    icon={BookCheck}
                    color="bg-green-50 text-green-600"
                />

                <StatCard
                    title="Currently Reading"
                    value={readingBooks}
                    description="Books in progress"
                    icon={Clock3}
                    color="bg-amber-50 text-amber-600"
                />

                <StatCard
                    title="Want to Read"
                    value={wantToReadBooks}
                    description="Waiting on your list"
                    icon={Bookmark}
                    color="bg-purple-50 text-purple-600"
                />
            </div>

                <section className="mt-10">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                    <h2 className="text-xl font-bold text-gray-900">
                        Recently Added Books
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Explore your latest additions.
                    </p>
                    </div>

                    <button
                    onClick={() => onNavigate('discover')}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
                    >
                    <Plus size={18} />
                    Add Book
                    </button>
                </div>

                {libraryBooks.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-12 text-center">
                    <BookOpen size={40} className="mx-auto text-gray-300" />
                    <h3 className="mt-4 font-semibold text-gray-700">
                        Your library is empty
                    </h3>
                    <p className="mt-2 text-sm text-gray-400">
                        Discover books and add your first book.
                    </p>

                    <button
                        onClick={() => onNavigate('discover')}
                        className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
                    >
                        Discover Books
                    </button>
                    </div>
                ) : (
                    <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {libraryBooks.slice(-4).reverse().map((book) => (
                        <BookCard
                        key={book.id}
                        book={{
                            title: book.title,
                            author: book.authors?.join(', ') || 'Unknown Author',
                            status: book.status,
                            rating: book.rating,
                            cover: book.thumbnail,
                        }}
                        />
                    ))}
                    </div>
                )}
                </section>
            </div>
        </main>
        </div>
    )
}

export default Dashboard