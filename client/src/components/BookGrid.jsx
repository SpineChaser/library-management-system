import { useEffect, useState } from 'react'
import BookCard from './BookCard'

const API_URL = import.meta.env.VITE_API_URL

function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchBooks = async () => {
      try {
        setLoading(true)
        setError('')

        const params = new URLSearchParams()

        if (genreId) {
          params.append('genreId', genreId)
        }

        if (search) {
          params.append('search', search)
        }

        const response = await fetch(
          `${API_URL}/books?${params.toString()}`,
          { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error('Unable to load books. Please try again.')
        }

        const result = await response.json()

        setBooks(Array.isArray(result) ? result : result.data || [])
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchBooks()

    return () => controller.abort()
  }, [genreId, search])

  if (loading) {
    return <p>Loading books...</p>
  }

  if (error) {
    return <p role="alert">{error}</p>
  }

  if (books.length === 0) {
    return <p>No books found. Try another search or genre.</p>
  }

  return (
    <section className="book-grid" aria-label="Book catalogue">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </section>
  )
}

export default BookGrid