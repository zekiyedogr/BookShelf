
import { BookPlus, BookCheck } from 'lucide-react'

const SearchBookCard = ({ book, onAdd, isAlreadyAdded }) => {
  const info = book.volumeInfo
  const cover = info.imageLinks?.thumbnail?.replace('http:', 'https:')

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex h-56 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
        {
            cover ? (
            <img
                src={cover}
                alt={info.title}
                className="h-full w-full object-contain"
            />
            ) : (
            <span className="text-sm text-gray-400">No Cover Available</span>
            )
        }
      </div>
      
      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="line-clamp-2 min-h-12 font-semibold text-gray-900">{info.title || 'Untitled'}</h3>
        <p className="mt-2 line-clamp-2 min-h-10 text-sm text-gray-500">{info.authors?.join(', ') || 'Unknown Author'}</p>
        <p className="mt-2 min-h-4 text-xs text-gray-400">{info.publishedDate || 'Unknown Publication Date'}</p>

        <button
          onClick={() => onAdd(book)}
          disabled={isAlreadyAdded}
          className={`mt-auto flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
            isAlreadyAdded
              ? 'cursor-not-allowed bg-green-50 text-green-700'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
        >
          {
            isAlreadyAdded ? (
                <>
                    <BookCheck size={17} />In Library
                </>
            ) : (
                <>
                <BookPlus size={17} />Add to Library
                </>
          )}
        </button>

      </div>
    </div>
  )
}

export default SearchBookCard