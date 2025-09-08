type Props = {
  query: string
  onSearch: (value: string) => void
  onClear: () => void
  showDropdown: boolean
}

const SearchBar = ({ query, onSearch, onClear }: Props) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSearch(e.target.value)
  }

  return (
    <div className="relative w-full max-w-md">
      <div className="flex items-center p-3 border rounded-lg bg-white">
        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Searching is easier"
          className="flex-1 outline-none text-gray-700"
        />
        {query && (
          <button
            onClick={onClear}
            title="Clear"
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar
