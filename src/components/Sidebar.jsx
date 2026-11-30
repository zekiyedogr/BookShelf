import {BookOpen, LayoutDashboard, Compass, Settings, Library } from 'lucide-react'

const Sidebar = ({ activePage, onNavigate }) => {
  return (
    <aside className="flex min-h-screen w-64 flex-col border-r border-gray-200 bg-white px-5 py-7">
      <div className="mb-12 flex items-center gap-3">
        <div className="rounded-xl bg-indigo-600 p-2.5 text-white">
          <BookOpen size={25} />
        </div>
        <h1 className="text-2xl font-bold text-gray-900">
          BookShelf
        </h1>
      </div>

      <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
        Menu
      </p>

      <nav className="flex flex-col gap-2">
        <button onClick={() => onNavigate('dashboard')}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
                activePage === 'dashboard'
                ? 'bg-indigo-50 font-medium text-indigo-700'
                : 'text-gray-500 hover:bg-gray-100'
            }`}
        >
            <LayoutDashboard size={20} />Dashboard
        </button>
        <button onClick={() => onNavigate('discover')}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
                activePage === 'discover'
                ? 'bg-indigo-50 font-medium text-indigo-700'
                : 'text-gray-500 hover:bg-gray-100'
            }`}
        >
            <Compass size={20} />Discover
        </button>
        <button onClick={() => onNavigate('library')}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 ${
                activePage === 'library'
                ? 'bg-indigo-50 font-medium text-indigo-700'
                : 'text-gray-500 hover:bg-gray-100'
            }`}
        >
            <Library size={20} />My Library
        </button>
      </nav>

      <div className="mt-auto">
        <a href="#" className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-500 transition hover:bg-gray-100">
          <Settings size={20} />Settings
        </a>

        <div className="mt-6 rounded-2xl bg-indigo-50 p-4">
          <BookOpen className="mb-3 text-indigo-600" size={24} />
          <p className="font-semibold text-gray-800">Keep Reading!</p>
          <p className="mt-1 text-sm text-gray-500">Every book opens a new world.</p>
        </div>
      </div>
    </aside>
  )
}


export default Sidebar