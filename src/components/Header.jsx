import { Search } from 'lucide-react'
import { useState } from 'react'

const Header = ({ title = 'My Dashboard', subtitle = 'Welcome back! Ready for your next adventure?', onSearch }) => {
    const [searchText, setSearchText] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()

        if (!searchText.trim()) return

        onSearch?.(searchText.trim())
        setSearchText('')
    }

    return (
        <header className="flex items-center justify-between border-b border-gray-200 bg-white px-8 py-5">
            <div>
                <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
                <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
            </div>

            <form
                onSubmit={handleSubmit}
                className="flex w-full items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5 sm:w-64"
            >
                <Search size={18} className="shrink-0 text-gray-400" />

                <input
                type="text"
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search books..."
                className="w-full min-w-0 bg-transparent text-sm outline-none"
                />

                <button type="submit" className="sr-only">Search</button>
            </form>
        </header>
    )
}

export default Header