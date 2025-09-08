import { useState } from 'react'
import { FiFile, FiUser, FiLink, FiMessageCircle, FiList } from 'react-icons/fi'
import type { Filter, Item } from '../types/index'
import FilterTabs from './FilterTabs'

type Counts = {
  file: number
  people: number
  chat: number
  list: number
  all: number
}

type Props = {
  data: Item[]
  filters: Filter
  visibility: Filter
  counts: Counts
  onFilterChange: (filterName: keyof Filter | 'all') => void
  onVisibilityChange: (filterName: keyof Filter) => void
}

const SearchResults = ({
  data,
  filters,
  visibility,
  counts,
  onFilterChange,
//   onVisibilityChange
}: Props) => {
  const [copiedId, setCopiedId] = useState<number | null>(null)

  const handleCopy = (id: number) => {
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1500)
  }

  const visibleData = data.filter(item => visibility[item.type])

  return (
    <div className="p-3">
      <FilterTabs
        filters={filters}
        counts={counts}
        onFilterChange={onFilterChange}
      />
      <div className="mt-2 space-y-2">
        {visibleData.length === 0 ? (
          <div className="text-gray-500 text-sm">No results found</div>
        ) : (
          visibleData.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between p-2 hover:bg-gray-100 rounded cursor-pointer"
            >
              <div className="flex items-center space-x-3">
                <div className="text-gray-500">
                  {item.type === 'file' && <FiFile />}
                  {item.type === 'people' && <FiUser />}
                  {item.type === 'chat' && <FiMessageCircle />}
                  {item.type === 'list' && <FiList />}
                </div>
                <div>
                  <div className="font-medium text-gray-800">{item.name}</div>
                  <div className="text-xs text-gray-500">{item.meta}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleCopy(item.id)}
                  aria-label="Copy link"
                  title="Copy link"
                  className="text-gray-500 hover:text-blue-600"
                >
                  <FiLink />
                </button>
                {copiedId === item.id && (
                  <span className="text-xs text-green-600">Link copied!</span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default SearchResults
