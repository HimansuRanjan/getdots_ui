import { useState } from 'react'
import SearchBar from './components/SearchBar'
import SearchResults from './components/SearchResults'
import searchDataJson from './data/searchData.json'
import type { Filter, Item } from './types/index'

// Type assertion ensures data is Item[]
const searchData: Item[] = searchDataJson as Item[]

function App() {
  const [query, setQuery] = useState('')
  const [filters, setFilters] = useState<Filter>({
    file: true,
    people: true,
    chat: true,
    list: true
  })

  const [visibility, setVisibility] = useState<Filter>({
    file: true,
    people: true,
    chat: true,
    list: true
  })

  const showDropdown = query.trim().length > 0

  const handleSearch = (value: string) => setQuery(value)
  const handleClear = () => setQuery('')

  const handleFilterChange = (filterName: keyof Filter | 'all') => {
    if (filterName === 'all') {
      setFilters({ file: true, people: true, chat: true, list: true })
    } else {
      setFilters(prev => ({ ...prev, [filterName]: !prev[filterName] }))
    }
  }

  const handleVisibilityChange = (filterName: keyof Filter) => {
    setVisibility(prev => ({ ...prev, [filterName]: !prev[filterName] }))
  }

  const filteredData = searchData.filter(item =>
    item.name.toLowerCase().includes(query.toLowerCase()) &&
    (
      (item.type === 'file' && filters.file) ||
      (item.type === 'people' && filters.people) ||
      (item.type === 'chat' && filters.chat) ||
      (item.type === 'list' && filters.list)
    )
  )

  const counts = {
    file: filteredData.filter(item => item.type === 'file').length,
    people: filteredData.filter(item => item.type === 'people').length,
    chat: filteredData.filter(item => item.type === 'chat').length,
    list: filteredData.filter(item => item.type === 'list').length,
    all: filteredData.length
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex justify-center items-start">
      <div className="w-full max-w-md bg-white rounded-lg shadow-md">
        <SearchBar
          query={query}
          onSearch={handleSearch}
          onClear={handleClear}
          showDropdown={showDropdown}
        />
        {showDropdown && (
          <SearchResults
            data={filteredData}
            filters={filters}
            visibility={visibility}
            counts={counts}
            onFilterChange={handleFilterChange}
            onVisibilityChange={handleVisibilityChange}
          />
        )}
      </div>
    </div>
  )
}

export default App
