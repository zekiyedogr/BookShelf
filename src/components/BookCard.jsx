import { Star } from 'lucide-react'

const BookCard = ({ book }) => {
  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="flex h-48 items-center justify-center overflow-hidden rounded-xl bg-gray-100">
        {book.cover ? (
          <img
            src={book.cover}
            alt={book.title}
            className="h-full w-full object-contain"
          />
        ) : (
          <div className="p-5 text-center">
            <p className="font-bold text-gray-600">
              {book.title}
            </p>
          </div>
        )}
      </div>

      <div className="mt-4">
        <h3 className="truncate font-semibold text-gray-800">
          {book.title}
        </h3>

        <p className="mt-1 truncate text-sm text-gray-500">
          {book.author}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
            {book.status}
          </span>

          <div className="flex shrink-0 items-center gap-1 text-sm text-amber-500">
            <Star size={15} fill="currentColor" />
            {book.rating || '-'}
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookCard