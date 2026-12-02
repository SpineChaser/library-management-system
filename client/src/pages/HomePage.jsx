import { useCallback, useState } from 'react'
import SearchBar from '../components/SearchBar'
import GenreFilter from '../components/GenreFilter'
import BookGrid from '../components/BookGrid'

function HomePage() {
  const [search, setSearch] = useState('')
  const [genreId, setGenreId] = useState('')

  const handleSearch = useCallback((value) => {
    setSearch(value)
  }, [])

  return (
    <main className="home-page">
      <header className="page-header">
        <p className="hero-label">YOUR KNOWLEDGE JOURNEY STARTS HERE</p>

        <h1>Discover your next great read.</h1>

        <p>
          Explore our collection of books, discover new ideas,
          and find stories worth remembering.
        </p>
      </header>

      <section className="catalogue-section">
        <div className="catalogue-heading">
          <div>
            <p className="section-label">EXPLORE THE COLLECTION</p>
            <h2>Our Book Catalogue</h2>
            <p>Find your next favourite book.</p>
          </div>
        </div>

        <section className="catalogue-controls">
          <SearchBar onSearch={handleSearch} />

          <GenreFilter
            selectedGenre={genreId}
            onGenreChange={setGenreId}
          />
        </section>

        <BookGrid genreId={genreId} search={search} />
      </section>
    </main>
  )
}

export default HomePage