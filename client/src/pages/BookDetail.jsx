import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const API_URL = import.meta.env.VITE_API_URL

function BookDetail() {
  const { id } = useParams()

  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchBook = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? 'Book not found.'
              : 'Unable to load book details.',
          )
        }

        const result = await response.json()
        setBook(result)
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

    fetchBook()

    return () => controller.abort()
  }, [id])

  if (loading) {
    return <main><p>Loading book details...</p></main>
  }

  if (error) {
    return (
      <main>
        <p role="alert">{error}</p>
        <Link to="/">← Back to catalogue</Link>
      </main>
    )
  }

  if (!book) {
    return <main><p>Book not found.</p></main>
  }

  return (
    <main className="detail-page">
      <Link className="back-link" to="/">
        ← Back to catalogue
      </Link>

      <section className="detail-layout">
        <div className="detail-cover">
          <span>{book.title?.charAt(0).toUpperCase() || 'B'}</span>
          <small>LIBRARY COLLECTION</small>
        </div>

        <div className="book-detail">
          <span className="book-genre">
            {book.genre?.name || 'General'}
          </span>

          <h1>{book.title}</h1>

          <p className="detail-author">
            Written by <strong>{book.author}</strong>
          </p>

          <div className="detail-information">
            <div>
              <span>ISBN</span>
              <strong>{book.isbn || 'Not available'}</strong>
            </div>

            <div>
              <span>Publication year</span>
              <strong>{book.publicationYear || 'Not available'}</strong>
            </div>

            <div>
              <span>Total copies</span>
              <strong>{book.totalCopies}</strong>
            </div>

            <div>
              <span>Available copies</span>
              <strong>{book.availableCopies}</strong>
            </div>
          </div>

          <p className="availability-note">
            {book.availableCopies > 0
              ? 'This book is currently available in the library.'
              : 'This book is currently unavailable.'}
          </p>
        </div>
      </section>
    </main>
  )
}

export default BookDetail