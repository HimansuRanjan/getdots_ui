import { useState } from 'react'
import type { Filter } from '../types/index'
import { FiSettings } from 'react-icons/fi'

type Counts = {
  file: number
  people: number
  chat: number
  list: number
  all: number
}

type Props = {
  filters: Filter
  counts: Counts
  onFilterChange: (filterName: keyof Filter | 'all') => void
}

const FilterTabs = ({ filters, counts, onFilterChange }: Props) => {
  const [open, setOpen] = useState(false)

  const toggleDropdown = () => setOpen(prev => !prev)

  return (
    <div className="flex items-center justify-between border-b border-gray-200 p-2">
      <div className="flex space-x-4 text-sm text-gray-600">
        <button
          onClick={() => onFilterChange('all')}
          className={`px-3 py-2 rounded-full ${
            filters.file && filters.people && filters.chat && filters.list
              ? 'bg-blue-100 text-blue-700'
              : 'hover:bg-gray-100'
          }`}
        >
          All  {counts.all}
        </button>
        <button
          onClick={() => onFilterChange('file')}
          className={`px-3 py-2 rounded-full ${
            filters.file ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
          }`}
        >
          File  {counts.file}
        </button>
        <button
          onClick={() => onFilterChange('people')}
          className={`px-3 py-2 rounded-full ${
            filters.people ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
          }`}
        >
          People  {counts.people}
        </button>
      </div>
      <div className="relative">
        <button
          onClick={toggleDropdown}
          className="p-2 text-gray-500 hover:text-gray-700"
          title="Settings"
        >
          <FiSettings size={20} />
        </button>
        {open && (
          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-300 rounded shadow-lg z-10">
            <button
              onClick={() => onFilterChange('chat')}
              className={`w-full text-left px-4 py-2 text-sm ${
                filters.chat ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
              }`}
            >
              Chat  {counts.chat}
            </button>
            <button
              onClick={() => onFilterChange('list')}
              className={`w-full text-left px-4 py-2 text-sm ${
                filters.list ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'
              }`}
            >
              List  {counts.list} 
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default FilterTabs
