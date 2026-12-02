import { useEffect, useState } from 'react'

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(searchTerm)
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [searchTerm, onSearch])

  return (
    <div className="search-wrapper">
      <span className="search-icon" aria-hidden="true">⌕</span>

      <input
        type="search"
        className="search-input"
        placeholder="Search by title or author..."
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        aria-label="Search books by title or author"
      />
    </div>
  )
}

export default SearchBar