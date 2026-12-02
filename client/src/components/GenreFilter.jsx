import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

function GenreFilter({ selectedGenre, onGenreChange }) {
  const [genres, setGenres] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const response = await fetch(`${API_URL}/genres`)

        if (!response.ok) {
          throw new Error('Failed to load genres')
        }

        const data = await response.json()
        setGenres(data)
      } catch (err) {
        setError(err.message)
      }
    }

    fetchGenres()
  }, [])

  return (
    <div className="genre-filter">
      <label htmlFor="genre-filter">Browse by genre</label>

      <select
        id="genre-filter"
        value={selectedGenre}
        onChange={(event) => onGenreChange(event.target.value)}
      >
        <option value="">All genres</option>

        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>

      {error && <p role="alert">{error}</p>}
    </div>
  )
}

export default GenreFilter